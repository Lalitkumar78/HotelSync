const QRCode = require("qrcode");
const crypto = require("crypto");

// Generates a signed payload string, then encodes it as a QR data URL.
// Signing prevents forged QR codes for room/visitor verification.
const generateSignedQR = async (payloadObj, secret) => {
  const payload = JSON.stringify(payloadObj);
  const signature = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  const signed = Buffer.from(JSON.stringify({ payload: payloadObj, signature })).toString(
    "base64"
  );
  const qrDataUrl = await QRCode.toDataURL(signed);
  return { code: signed, qrDataUrl };
};

const verifySignedQR = (signedString, secret) => {
  try {
    const decoded = JSON.parse(Buffer.from(signedString, "base64").toString("utf-8"));
    const expected = crypto
      .createHmac("sha256", secret)
      .update(JSON.stringify(decoded.payload))
      .digest("hex");
    return expected === decoded.signature ? decoded.payload : null;
  } catch {
    return null;
  }
};

module.exports = { generateSignedQR, verifySignedQR };
