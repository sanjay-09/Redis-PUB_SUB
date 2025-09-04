import { channel } from "diagnostics_channel";
import { redis, redisPub, redisSub } from "./client/index.js";

const initiateRedisPubSub=()=>{
    //register to the channel stocks:price
    redisSub.subscribe('stocks:price',(err,count)=>{
        if(err){
            console.log(err);
        }
        console.log(`register to the channel ${count}`)
    })

    //subscribe to that channel
    redisSub.on('message',(channel,message)=>{
        console.log(channel,message);
        const key=`${channel}:${new Date().toISOString()}`;
        redis.hset(key,"data",message);

    })

    setInterval(()=>{
         redisPub.publish("stocks:price",JSON.stringify({
        stock:"apple", 
        price:234
        
    }))

    },200000);
}
export default initiateRedisPubSub;