import passport from "passport";
import dotenv from "dotenv";
import { Strategy as GitHubStrategy } from "passport-github2";
import User from "../models/user.model.js";

dotenv.config();

passport.serializeUser(function(user, done) {
  done(null, user);
});

passport.deserializeUser(function(obj, done) {
  done(null, obj);
});

passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: "https://github-mern-app-f3rb.onrender.com/api/auth/github/callback",
  },
  async function(accessToken, refreshToken, profile, done) {
    try {
      const user = await User.findOneAndUpdate(
        { username: profile.username },         // find by username (was wrongly using githubId)
        {
          name: profile.displayName,
          username: profile.username,
          profileUrl: profile.profileUrl,
          avatarUrl: profile.photos[0].value,
        },
        { upsert: true, new: true }             // create if not found, return updated doc
      );
      done(null, user);
    } catch (error) {
      done(error, null);
    }
  }
));