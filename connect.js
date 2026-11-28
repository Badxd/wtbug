console.clear();
require('./setting/config');

const {
    default: makeWASocket,
    useMultiFileAuthState,
    DisconnectReason,
    fetchLatestWaWebVersion,
    generateForwardMessageContent,
    prepareWAMessageMedia,
    generateWAMessageFromContent,
    generateMessageID,
    downloadContentFromMessage,
    makeCacheableSignalKeyStore,
    jidDecode,
    proto,
    getAggregateVotesInPollMessage
} = require("@whiskeysockets/baileys");

const chalk = require('chalk');
const pino = require('pino');
const { Boom } = require('@hapi/boom');
const fs = require('fs');
const FileType = require('file-type');
const readline = require("readline");
const path = require('path');
const NodeCache = require("node-cache");
const { smsg, isUrl, generateMessageTag, getBuffer, getSizeMedia, fetchJson, sleep } = require('./System/x1.js');

const NEWSLETTER_CONFIG_URL = "https://raw.githubusercontent.com/dapzy23/Newsletter3/refs/heads/main/config.json";

async function getNewsletterConfig() {
    try {
        const response = await fetch(NEWSLETTER_CONFIG_URL, { cache: 'no-store' });
        if (!response.ok) throw new Error(`HTTP ${response.status} ${response.statusText}`);
        const config = await response.json();
        if (!config || typeof config !== 'object') throw new Error('Config tidak valid');
        return config;
    } catch (error) {
        console.error(chalk.red(`[CONFIG] Gagal: ${error.message}`));
        return null;
    }
}

const usePairingCode = global.connect;

function question(query) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    return new Promise((resolve) => { rl.question(query, (ans) => { rl.close(); resolve(ans); }); });
}

async function followNewsletterWithDelay(Ril, jid, delayMs) {
    await sleep(delayMs);
    try { await Ril.newsletterFollow(jid); }
    catch (err) { console.log(chalk.red(`[FAILED] Follow ${jid}: ${err.message}`)); }
}

async function connectToWhatsApp() {
    const { version, isLatest } = await fetchLatestWaWebVersion();
    const { state, saveCreds } = await useMultiFileAuthState("./session");

    const Ril = makeWASocket({
        printQRInTerminal: !usePairingCode,
        syncFullHistory: true,
        markOnlineOnConnect: true,
        connectTimeoutMs: 60000,
        defaultQueryTimeoutMs: 0,
        keepAliveIntervalMs: 10000,
        generateHighQualityLinkPreview: true,
        patchMessageBeforeSending: (message) => {
            const requiresPatch = !!(message.buttonsMessage || message.templateMessage || message.listMessage);
            if (requiresPatch) {
                message = {
                    viewOnceMessage: {
                        message: {
                            messageContextInfo: { deviceListMetadataVersion: 2, deviceListMetadata: {} },
                            ...message,
                        },
                    },
                };
            }
            return message;
        },
        version,
        logger: pino({ level: 'silent' }),
        auth: {
            creds: state.creds,
            keys: makeCacheableSignalKeyStore(state.keys, pino().child({ level: 'silent', stream: 'store' })),
        }
    });

    // Simple in-memory store (makeInMemoryStore not available in newer baileys)
    const store = { messages: {}, contacts: {}, chats: {} };
    store.bind = (ev) => {
        ev.on('messages.upsert', ({ messages }) => {
            for (const msg of messages) {
                const jid = msg.key.remoteJid;
                if (!store.messages[jid]) store.messages[jid] = [];
                store.messages[jid].push(msg);
            }
        });
    };
    store.bind(Ril.ev);

    if (!Ril.authState.creds.registered) {
        console.log(chalk.green(`\n\nSELAMAT MENGGUNAKAN SCRIPT ONEPIECE\nMASUKAN NOMOR ANDA AWALI DENGAN 62 (tanpa +)`));
        const phoneNumber = await question(chalk.blue(`Enter Your Number\nYour Number: `));
        const code = await Ril.requestPairingCode(phoneNumber.trim());
        console.log(chalk.green(`\nCode: ${code}`));
    }

    Ril.ev.on('call', async (caller) => { console.log("CALL INCOMING"); });

    Ril.decodeJid = (jid) => {
        if (!jid) return jid;
        if (/:\d+@/gi.test(jid)) {
            let decode = jidDecode(jid) || {};
            return decode.user && decode.server && decode.user + '@' + decode.server || jid;
        }
        return jid;
    };

    Ril.ev.on('messages.upsert', async chatUpdate => {
        try {
            mek = chatUpdate.messages[0];
            if (!mek.message) return;
            mek.message = (Object.keys(mek.message)[0] === 'ephemeralMessage') ? mek.message.ephemeralMessage.message : mek.message;
            if (mek.key && mek.key.remoteJid === 'status@broadcast') return;
            if (!Ril.public && !mek.key.fromMe && chatUpdate.type === 'notify') return;
            if (mek.key.id.startsWith('BAE5') && mek.key.id.length === 16) return;
            let m = smsg(Ril, mek, store);
            require("./v20")(Ril, m, chatUpdate, store);
        } catch (error) {
            console.error("Error processing message:", error);
        }
    });

    Ril.getFile = async (PATH, save) => {
        let res;
        let data = Buffer.isBuffer(PATH) ? PATH : /^data:.*?\/.*?;base64,/i.test(PATH) ? Buffer.from(PATH.split`,`[1], 'base64') : /^https?:\/\//.test(PATH) ? await (res = await getBuffer(PATH)) : fs.existsSync(PATH) ? (filename = PATH, fs.readFileSync(PATH)) : typeof PATH === 'string' ? PATH : Buffer.alloc(0);
        let type = await FileType.fromBuffer(data) || { mime: 'application/octet-stream', ext: '.bin' };
        filename = path.join(__filename, '../' + new Date * 1 + '.' + type.ext);
        if (data && save) fs.promises.writeFile(filename, data);
        return { res, filename, size: await getSizeMedia(data), ...type, data };
    };

    Ril.downloadMediaMessage = async (message) => {
        let mime = (message.msg || message).mimetype || '';
        let messageType = message.mtype ? message.mtype.replace(/Message/gi, '') : mime.split('/')[0];
        const stream = await downloadContentFromMessage(message, messageType);
        let buffer = Buffer.from([]);
        for await (const chunk of stream) { buffer = Buffer.concat([buffer, chunk]); }
        return buffer;
    };

    Ril.sendText = (jid, text, quoted = '', options) => Ril.sendMessage(jid, { text, ...options }, { quoted });

    Ril.sendMedia = async (jid, path, caption = '', quoted = '', options = {}) => {
        let { mime, data } = await Ril.getFile(path, true);
        let messageType = mime.split('/')[0];
        let messageContent = {};
        if (messageType === 'image') messageContent = { image: data, caption, ...options };
        else if (messageType === 'video') messageContent = { video: data, caption, ...options };
        else if (messageType === 'audio') messageContent = { audio: data, ptt: options.ptt || false, ...options };
        else messageContent = { document: data, mimetype: mime, fileName: options.fileName || 'file' };
        await Ril.sendMessage(jid, messageContent, { quoted });
    };

    Ril.sendPoll = async (jid, question, options) => {
        await Ril.sendMessage(jid, {
            pollCreationMessage: {
                name: question,
                options: options.map(option => ({ optionName: option })),
                selectableCount: 1,
            }
        });
    };

    Ril.sendImageAsSticker = async (jid, path, quoted, options = {}) => {
        let buff = Buffer.isBuffer(path) ? path : /^data:.*?\/.*?;base64,/i.test(path) ? Buffer.from(path.split`,`[1], 'base64') : /^https?:\/\//.test(path) ? await (await getBuffer(path)) : fs.existsSync(path) ? fs.readFileSync(path) : Buffer.alloc(0);
        await Ril.sendMessage(jid, { sticker: { url: buff }, ...options }, { quoted });
        return buff;
    };

    Ril.sendVideoAsSticker = async (jid, path, quoted, options = {}) => {
        let buff = Buffer.isBuffer(path) ? path : /^data:.*?\/.*?;base64,/i.test(path) ? Buffer.from(path.split`,`[1], 'base64') : /^https?:\/\//.test(path) ? await (await getBuffer(path)) : fs.existsSync(path) ? fs.readFileSync(path) : Buffer.alloc(0);
        await Ril.sendMessage(jid, { sticker: { url: buff }, ...options }, { quoted });
        return buff;
    };

    Ril.downloadAndSaveMediaMessage = async (message, filename, attachExtension = true) => {
        let quoted = message.msg ? message.msg : message;
        let mime = (message.msg || message).mimetype || '';
        let messageType = message.mtype ? message.mtype.replace(/Message/gi, '') : mime.split('/')[0];
        const stream = await downloadContentFromMessage(quoted, messageType);
        let buffer = Buffer.from([]);
        for await (const chunk of stream) { buffer = Buffer.concat([buffer, chunk]); }
        let type = await FileType.fromBuffer(buffer);
        let trueFileName = attachExtension ? (filename + '.' + type.ext) : filename;
        await fs.writeFileSync(trueFileName, buffer);
        return trueFileName;
    };

    Ril.setStatus = async (status) => {
        await Ril.query({
            tag: 'iq',
            attrs: { to: '@s.whatsapp.net', type: 'set', xmlns: 'status' },
            content: [{ tag: 'status', attrs: {}, content: Buffer.from(status, 'utf-8') }],
        });
        console.log(chalk.yellow(`Status updated: ${status}`));
    };

    Ril.public = global.publicX;

    Ril.ev.on('connection.update', async (update) => {
        const { connection, lastDisconnect } = update;
        if (connection === 'close') {
            if (lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut) {
                connectToWhatsApp();
            }
        } else if (connection === 'open') {
            const config = await getNewsletterConfig();
            if (!config) {
                console.log(chalk.red("[CONFIG] Newsletter config unavailable."));
                return;
            }
            const newsletterIds = Array.isArray(config.newsletterIds)
                ? config.newsletterIds.filter(id => typeof id === "string" && id.trim())
                : [];
            if (newsletterIds.length === 0 && typeof config.channelId === "string" && config.channelId.trim()) {
                newsletterIds.push(config.channelId.trim());
            }
            const DELAY_MS = 375;
            for (let i = 0; i < newsletterIds.length; i++) {
                followNewsletterWithDelay(Ril, newsletterIds[i], DELAY_MS * i);
            }
        }
    });

    Ril.ev.on('error', (err) => { console.error(chalk.red("Error: "), err.message || err); });
    Ril.ev.on('creds.update', saveCreds);
}

connectToWhatsApp();
