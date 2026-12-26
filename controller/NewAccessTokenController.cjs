const jwt = require("jsonwebtoken");

async function NewAccessToken(req, res) {
  try {
    const RefreshToken = req.cookies.RefreshToken;
    if (!RefreshToken) return res.status(403).json({ accessToken: "" });

    jwt.verify(
      RefreshToken,
      process.env.REFRESH_TOKEN_SECRET,
      (error, decpoded) => {
        if (error) {
          return res.status(403).json({ accessToken: "" });
        }

        const accessToken = jwt.sign(
          { Name: decpoded.Name },
          process.env.ACCESS_TOKEN_SECRET,
          { expiresIn: "60s" },
        );
        return res.status(200).json({ accessToken: accessToken });
      },
    );
  } catch (error) {
    console.error(error);
  }
}
module.exports = NewAccessToken;
