import Fastify from 'fastify'
import'./bot';

const app = Fastify({
  logger: true
})



app.get("/", async () => {
  return { status: "Twitter Growth Engine is running" };
});

app.listen({ port: 3000 }, (err) => {
  if (err) throw err;
  console.log("Server running on http://localhost:3000");
});