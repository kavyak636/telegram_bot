

// telegram
const { Telegraf } = require("telegraf");
const bot = new Telegraf('8171891361:AAEDMdoptiWEqFc3gPPteJKuADMVvA1W-cg');
bot.start((ctx) => {
  ctx.reply("Hello I am kle bot");
});
bot.command('kle', (ctx) => {
  ctx.reply("KLE Technological University");
});
bot.command('link', (ctx) => {
  ctx.replyWithHTML("<a href='http://www.klescpdds.edu.in'></a>");
});

bot.command('location',(ctx)=>{ctx.replyWithLocation(16.386,75.114)})

bot.command('meme',async(ctx)=>{ 
    await ctx.replyWithAnimation('https://media.istockphoto.com/id/538665020/photo/internet-meme-why-you-no-rage-face-3d-illustration.jpg?s=612x612&w=0&k=20&c=5D_g8Jy8kqg5Op2bb4RvcH8_6y0HGPqt29TKDrEqLyM=');

})

bot.launch();