const e=require('express');
const a=e();
a.listen(3000,()=>{console.log("3000")});
a.get("/",(req,res)=>{res.send("3000 pg4")});
