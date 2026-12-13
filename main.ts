import { runBot } from './vendor/makefun-bot.ts';
import { createOfiStrategy, QUANT_PARAMS } from './strategy.ts';

await runBot(createOfiStrategy(QUANT_PARAMS));
