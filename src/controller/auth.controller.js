import * as AuthService from "../services/auth.service.js";

export const signup = async (req, res) => {
  try {
    const result = await AuthService.signup(req.body);
    return res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const verifyOTP = async (req, res) => {
  try {
    const result = await AuthService.verifyOTP(req.body);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const signin = async (req, res) => {
  try {
    const tokens = await AuthService.signin(req.body);
    res.json(tokens);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    const token = await AuthService.refreshAccessToken(refreshToken);
    res.json(token);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const logout = async (req, res) => {
  try {
    const { userId } = req.body;
    const result = await AuthService.logout(userId);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
