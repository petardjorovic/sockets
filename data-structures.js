const redis = require("redis");

const client = redis.createClient();

client.on("error", err => console.log("Redis Client Error", err));

async function redisDataStrictures() {
    try {
        await client.connect();
        console.log("Connected to redis");

        //! STRINGS -> SET, GET, MSET(multiSet), MGET(multiGet), DEL

        // client.set("user:name", "Petar")

        // const name = await client.get("user:name");
        // console.log(name);

        // await client.mSet(["user:email", "petar@gmail.com", "user:age", "36", "user:country", "Serbia"]);

        // const [email, age, country] = await client.mGet(["user:email", "user:age", "user:country"])

        // console.log(email, age, country);


        //! LIST -> LPUSH, RPUSH, LRANGE, LPOP, RPOP

        // await client.lPush("notes", ["notes1", "notes2", "notes3",])
        // const extractAllNotes = await client.lRange("notes", 0, -1);
        // console.log(extractAllNotes);

        // await client.lPop("notes")

        // await client.rPop("notes")

        // const remainingNotes = await client.lRange("notes", 0, -1);

        // console.log(remainingNotes);

        //! SETS -> SADD, SMEMBERS, SISMEMBER, SREM

        // await client.sAdd("user:nickName", ["Marko", "Milos", "Ana"]);
        // const nicknames = await client.sMembers("user:nickName");
        // console.log(nicknames);

        // console.log(await client.sIsMember("user:nickName", "Milo"));

        // await client.sRem("user:nickName", "Marko");

        // const updatedNames = await client.sMembers("user:nickName");
        // console.log(updatedNames);

        //! SORTED SETS -> ZADD, ZRANGE, ZRANK, ZREM

        // await client.zAdd("cart", [
        //     { score: 100, value: "cart1" },
        //     { score: 150, value: "cart2" },
        //     { score: 10, value: "cart3" },
        // ])

        // const cart = await client.zRange("cart", 0, -1)
        // const cartWithScores = await client.zRangeWithScores("cart", 0, -1)

        // console.log(cart);
        // console.log(cartWithScores);

        // console.log(await client.zRank("cart", "cart3"));

        //! HASH -> HSET, HGET, HGETALL, HDEL

        // await client.hSet("product:1", {
        //     name: "Product 1",
        //     description: "product 1 description",
        //     rating: "5"
        // })

        // const getProductRating = await client.hGet("product:1", "rating")
        // console.log(getProductRating);

        // const getProductDetails = await client.hGetAll("product:1")
        // console.log(getProductDetails);

        // await client.hDel("product:1", "rating");

        // console.log(await client.hGetAll("product:1"));
    } catch (error) {
        console.error(error);
    } finally {
        await client.quit()
    }
}

redisDataStrictures()