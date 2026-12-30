module.exports=()=>require("playwright").chromium.launch({args:["--single-process","--disable-gpu"],...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})})
