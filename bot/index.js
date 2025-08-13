{\rtf1\ansi\ansicpg1251\cocoartf2761
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;\f1\fnil\fcharset0 HelveticaNeue;\f2\fnil\fcharset0 AppleColorEmoji;
\f3\fnil\fcharset0 STIXTwoMath-Regular;}
{\colortbl;\red255\green255\blue255;\red82\green173\blue247;}
{\*\expandedcolortbl;;\cspthree\c47284\c72889\c95518;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 import \{ Telegraf, Markup \} from 'telegraf';\
\
const BOT_TOKEN = '7686735424:AAEuMdqlpic3EUF7Fk6aKQ2YISTKRO1j8_M';       \
const MINIAPP_URL = 'https://fluf-tg-store.vercel.app/'; \
const OWNER_ID = '
\f1\fs26 \cf2 7076596313
\f0\fs24 \cf0 ';           \
\
const bot = new Telegraf(BOT_TOKEN);\
\
bot.start((ctx) => \{\
  return ctx.reply(\
    '\uc0\u1044 \u1086 \u1073 \u1088 \u1086  \u1087 \u1086 \u1078 \u1072 \u1083 \u1086 \u1074 \u1072 \u1090 \u1100 ! \u1054 \u1090 \u1082 \u1088 \u1086 \u1081  \u1082 \u1072 \u1090 \u1072 \u1083 \u1086 \u1075 :',\
    Markup.keyboard([\
      [Markup.button.webApp('
\f2 \uc0\u55357 \u57042 
\f0  \uc0\u1054 \u1090 \u1082 \u1088 \u1099 \u1090 \u1100  \u1084 \u1072 \u1075 \u1072 \u1079 \u1080 \u1085 ', MINIAPP_URL)]\
    ]).resize()\
  );\
\});\
\
bot.on('web_app_data', (ctx) => \{\
  try \{\
    const data = JSON.parse(ctx.message.web_app_data.data);\
    if (data.type === 'order') \{\
      let text = '
\f2 \uc0\u55357 \u57037 
\f0  \uc0\u1053 \u1086 \u1074 \u1099 \u1081  \u1079 \u1072 \u1082 \u1072 \u1079 :\\n\\n';\
      data.items.forEach(i => \{\
        text += `$\{i.name\} \'d7 $\{i.qty\} = $\{i.sum\}
\f3 \uc0\u8381 
\f0 \\n`;\
      \});\
      text += `\\n\uc0\u1048 \u1090 \u1086 \u1075 \u1086 : $\{data.total\}
\f3 \uc0\u8381 
\f0 `;\
      ctx.telegram.sendMessage(OWNER_ID, text);\
    \}\
  \} catch (e) \{\
    console.error('\uc0\u1054 \u1096 \u1080 \u1073 \u1082 \u1072  \u1087 \u1072 \u1088 \u1089 \u1080 \u1085 \u1075 \u1072  \u1079 \u1072 \u1082 \u1072 \u1079 \u1072 ', e);\
    ctx.reply('\uc0\u1054 \u1096 \u1080 \u1073 \u1082 \u1072  \u1087 \u1088 \u1080  \u1086 \u1073 \u1088 \u1072 \u1073 \u1086 \u1090 \u1082 \u1077  \u1079 \u1072 \u1082 \u1072 \u1079 \u1072 ');\
  \}\
\});\
\
bot.launch();\
}