const redis = require("redis");

const client = redis.createClient()

client.on("error", err => console.log("Redis Client Error", err));

// pub / sub ->
// publisher -> send -> channel -> subscriber -> consume

async function pubSub() {
    try {
        await client.connect();
        console.log("Connected to redis");

        // const subscriber = client.duplicate();  // create a new client -> shares the same connection
        // await subscriber.connect() // connect to redis server for the subscriber

        // await subscriber.subscribe("dummy-channel", (message, channel) => {
        //     console.log(`Received message from ${channel} : ${message}`);
        // })

        // // publish message to dummy-channel
        // await client.publish("dummy-channel", "Some message from publisher");
        // await client.publish("dummy-channel", "Some new message from publisher again");

        // await new Promise((resolve) => setTimeout(resolve, 3000))

        // await subscriber.unsubscribe("dummy-channel")
        // await subscriber.quit()  // close subscriber connection

        //* pipelining & trnsactions
        // const multi = client.multi();

        // multi.set("key-transaction1", "value1");
        // multi.set("key-transaction2", "value2");
        // multi.get("key-transaction1")
        // multi.get("key-transaction2")

        // const result = await multi.exec();
        // console.log(result);

        // const pipeline = client.multi();
        // pipeline.set("pipeline1", "value1");
        // pipeline.set("pipeline2", "value2");
        // pipeline.get("pipeline1")
        // pipeline.get("pipeline2")

        // const pipelineResults = await pipeline.exec()

        // console.log(pipelineResults);

        // // batch data operation
        // const pipelineOne = client.multi();

        // for (let i = 0; i < 1000; i++) {
        //     pipelineOne.set(`user:${i}:action`, `Action ${i}`)
        // }

        // await pipelineOne.exec()

        // const dummyExample = client.multi()

        // multi.decrBy('account:1234:balance', "100");
        // multi.incrBy('account:0000:balance', "100");

        // const finalResults = await multi.exec();

        // const cartExample = client.multi();

        // multi.hIncrBy('cart:1234', "item_count", 1);
        // multi.hIncrBy('cart:1234', "total_price", 10);

        // await multi.exec();

        console.log(`Perfomance test`);

        console.time('Without pipelining');

        for (let i = 0; i < 1000; i++) {
            await client.set(`user:${i}`, `user_value${i}`)
        }

        console.timeEnd("Without pipelining")

        console.time("with pipeline")

        const bigPipeline = client.multi();

        for (let i = 0; i < 1000; i++) {
            bigPipeline.set(`user:${i}`, `user_action${i}`)
        }

        await bigPipeline.exec();

        console.timeEnd("with pipeline")

    } catch (error) {
        console.error(error);
    } finally {
        await client.quit()
    }
}

pubSub()