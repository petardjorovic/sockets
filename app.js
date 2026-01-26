const redis = require("redis");


const client = redis.createClient();

client.on("error", err => console.log("Redis Client Error", err));

// {
//     host: 'localhost',
//     port: 6379
// }

async function testRedisConncetion() {
    try {
        await client.connect()
        console.log("Connected to redis");

        client.set("key", "value")
        const extractedValue = await client.get("key");
        console.log(extractedValue);

        const deletedKey = await client.del("key");
        console.log(deletedKey);

        const newValue = await client.get("key");
        console.log(newValue);

        client.set("count", "100");

        client.incr("count");

        console.log(await client.get("count"));

        client.decr("count");
        client.decr("count");
        client.decr("count");
        client.decr("count");
        client.decr("count");

        console.log(await client.get("count"));
    } catch (error) {
        console.error(error);
    } finally {
        await client.quit()
    }
}

testRedisConncetion()
