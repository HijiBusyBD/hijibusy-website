/**
 * Plain-Node unit test for the Paddle webhook signature logic.
 * No external dependencies. Run: node test/worker/verify-signature.test.js
 */
const { verifyPaddleSignature, signPaddlePayload } = require("./verify-signature.js");

const SECRET = "paddle_sandbox_test_secret";

function buildBody(overrides = {}) {
  return JSON.stringify({
    event_type: "transaction.completed",
    occurred_at: "2026-12-10T10:00:00.000Z",
    data: {
      id: "txn_test_01",
      currency_code: "USD",
      customer: { email: "buyer@example.com" },
      items: [{ price: { description: "HijiBusy AI Automation Starter Kit", product_id: "pro_test123" } }],
      details: { totals: { subtotal: "2900" } },
      ...overrides,
    },
  });
}

async function main() {
  let passed = 0, failed = 0;
  const check = (name, cond) => {
    if (cond) { passed++; console.log(`  PASS  ${name}`); }
    else { failed++; console.error(`  FAIL  ${name}`); }
  };

  const ts = String(Math.floor(Date.now() / 1000));
  const body = buildBody();

  // 1. Valid signature
  const validHeader = await signPaddlePayload(body, ts, SECRET);
  check("valid signature passes", (await verifyPaddleSignature(body, validHeader, SECRET)) === true);

  // 2. Tampered body (signature made for other body)
  const otherBody = buildBody({ id: "txn_evil_99" });
  check("tampered body fails", (await verifyPaddleSignature(otherBody, validHeader, SECRET)) === false);

  // 3. Tampered signature
  const tamperedHeader = validHeader.slice(0, -2) + "00";
  const tamperedOk = validHeader.endsWith("00") ? (await verifyPaddleSignature(body, tamperedHeader, SECRET)) === false : true;
  const flipped = validHeader.slice(0, -1) + (validHeader.endsWith("0") ? "1" : "0");
  check("tampered signature fails", (await verifyPaddleSignature(body, flipped, SECRET)) === false);

  // 4. Missing ts
  const noTs = validHeader.replace(/^ts=\d+;/, "");
  check("missing ts fails", (await verifyPaddleSignature(body, noTs, SECRET)) === false);

  // 5. Missing h1
  const noH1 = validHeader.replace(/;h1=[0-9a-f]+$/, "");
  check("missing h1 fails", (await verifyPaddleSignature(body, noH1, SECRET)) === false);

  // 6. Missing whole header (empty)
  check("empty header fails", (await verifyPaddleSignature(body, "", SECRET)) === false);

  // 7. Wrong secret
  check("wrong secret fails", (await verifyPaddleSignature(body, validHeader, "wrong_secret")) === false);

  // 8. Non-hex h1 junk
  check("junk header fails", (await verifyPaddleSignature(body, "ts=123;h1=zzzz", SECRET)) === false);

  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed === 0 ? 0 : 1);
}

main().catch(e => { console.error(e); process.exit(1); });
