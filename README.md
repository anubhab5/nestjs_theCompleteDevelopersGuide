<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

# Feature: Messages API and DTO Validation

This NestJS application demonstrates dependency injection, a JSON-file-backed message repository, and validation of incoming request payloads using DTOs and a global `ValidationPipe`.

## 1. Feature overview

The application exposes a small Messages API. Requests pass through NestJS validation before reaching the controller, and successful operations are handled through this flow:

- `MessagesController` receives HTTP requests.
- `MessageService` contains the application operations.
- `MessagesRepository` reads and writes message data in `messages.json`.
- `CreateMessageDto` validates the POST request body.

## 2. Concepts explained

### DTOs

A DTO (Data Transfer Object) describes the shape of incoming data. `CreateMessageDto` requires `content` to be a string:

```ts
import { IsString } from 'class-validator';

export class CreateMessageDto {
  @IsString()
  content!: string;
}
```

### ValidationPipe

A global `ValidationPipe` checks incoming request payloads against the DTO metadata and rejects invalid input before it reaches a controller method.

```ts
import { ValidationPipe } from '@nestjs/common';

app.useGlobalPipes(new ValidationPipe());
```

The application also uses `class-validator` and `class-transformer` to support validation and request transformation.

### Why this matters

Without validation:

- Invalid data can reach service and repository logic.
- Malformed requests can cause runtime errors.
- Incoming values are not enforced consistently.

With validation:

- Invalid requests receive a clean HTTP 400 response.
- Controllers receive values matching the expected shape.
- Service and repository code becomes easier to reason about and test.

## 3. Files created or modified

- `src/main.ts` — registers the global validation pipe and starts the server.
- `src/messages/dtos/create-message.dt.ts` — defines the create-message DTO.
- `src/messages/messages.controller.ts` — exposes Messages API routes.
- `src/messages/messages.service.ts` — coordinates message operations.
- `src/messages/messages.repository.ts` — reads and writes `messages.json`.
- `src/messages/messages.module.ts` — registers controllers and providers.
- `messages.json` — stores message records.

## 4. API endpoints

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/messages` | Returns all messages |
| `GET` | `/messages/:id` | Returns one message by ID |
| `POST` | `/messages` | Creates a message |

## 5. Implementation walkthrough

### Step 1: Define the DTO contract

`CreateMessageDto` describes the POST request body:

```ts
export class CreateMessageDto {
  @IsString()
  content!: string;
}
```

### Step 2: Inject the DTO into the controller

The controller accepts the validated body and passes only its `content` value to the service:

```ts
@Post()
public createMessage(@Body() body: CreateMessageDto) {
  return this.messageService.createMessage(body.content);
}
```

### Step 3: Enable validation globally

The validation pipe is registered during application bootstrap:

```ts
async function bootstrap() {
  const app = await NestFactory.create(MessagesModule);
  app.useGlobalPipes(new ValidationPipe());
  await app.listen(process.env.PORT ?? 3000);
}
```

### Step 4: Persist the message

The repository appends a randomly generated numeric ID to `messages.json`:

```ts
const id = Math.floor(Math.random() * 999);
messages[id] = { id, content };
await writeFile('messages.json', JSON.stringify(messages));
```

## 6. Required dependencies

The validation packages are already included in `package.json`:

```bash
npm install class-validator class-transformer
```

## 7. API examples

### List messages

```bash
curl http://localhost:3000/messages
```

### Find a message

```bash
curl http://localhost:3000/messages/9
```

### Valid create request

```bash
curl -X POST http://localhost:3000/messages \
  -H "Content-Type: application/json" \
  -d '{"content":"Hello from NestJS"}'
```

Expected result:

- The request is accepted.
- A new numeric ID is generated.
- The message is written to `messages.json`.

### Invalid create request

```bash
curl -X POST http://localhost:3000/messages \
  -H "Content-Type: application/json" \
  -d '{"content":123}'
```

Expected result:

- NestJS rejects the request.
- The response is an HTTP 400 validation error.
- The repository is not called.

## 8. Commands to run and test

### Install dependencies

```bash
npm install
```

### Development mode

```bash
npm run start:dev
```

### Other run modes

```bash
npm run start
npm run start:prod
```

### Unit tests

```bash
npm run test
```

### End-to-end tests

```bash
npm run test:e2e
```

### Test coverage

```bash
npm run test:cov
```

## 9. Expected behavior

When the application is configured correctly:

- Valid string content passes validation.
- Invalid content types fail early.
- `GET /messages` returns all records.
- `GET /messages/:id` returns the matching record.
- `POST /messages` persists new records to `messages.json`.
- Validation errors return a consistent HTTP 400 response.

## 10. Common mistakes and troubleshooting

### Validation is not working

Confirm both packages are installed:

```bash
npm install class-validator class-transformer
```

### Global pipe is missing

Confirm `ValidationPipe` is registered in `src/main.ts`:

```ts
app.useGlobalPipes(new ValidationPipe());
```

### The server cannot start

Check the existing terminal for the exact compiler or runtime error, then verify dependencies with:

```bash
npm install
npm run build
```

### Incorrect DTO import path

The controller imports the DTO using:

```ts
import { CreateMessageDto } from './dtos/create-message.dt';
```

Make sure property names and import paths match exactly.

### Messages do not persist

Ensure the application is started from the project root where `messages.json` exists, because repository operations use relative file paths.

## 11. Learning exercises

1. Add an `author` field and validate it with `@IsString()`.
2. Add `@IsNotEmpty()` and test empty strings.
3. Add `@MinLength(3)` and test different payload lengths.
4. Configure `whitelist: true` and `forbidNonWhitelisted: true`.
5. Enable `transform: true` and test class transformation.
6. Add better handling for missing message IDs.

## 12. Next concept ideas

After this feature, the natural next topics are:

- Exception filters
- Custom validation pipes
- DTO transformation
- Authentication and guards
- Testing validation behavior
- Database-backed repositories
- Custom service and repository abstractions
