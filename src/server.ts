import app from "./app";
import { env } from "./config/env";

app.listen(env.port, () => {
  console.log(
    `🚀 Audio Message Search running on port ${env.port} (${env.nodeEnv})`
  );
});
