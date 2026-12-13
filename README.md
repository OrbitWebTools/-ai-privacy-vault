# 🔒 AI Privacy Vault

**Local PII redaction & encrypted conversation log for ChatGPT, Claude, Gemini**  
100% browser-based • Zero backend • Data never leaves your machine

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![PWA Ready](https://img.shields.io/badge/PWA-Ready-green.svg)](https://web.dev/progressive-web-apps/)
[![Privacy First](https://img.shields.io/badge/Privacy-First-blue.svg)](https://github.com/YOUR_USERNAME/ai-privacy-vault)

## 🎯 Problem

Every day, developers and professionals paste **sensitive data** into AI chat interfaces:
- API keys (OpenAI, Anthropic, Google, GitHub, AWS)
- Database connection strings
- Private keys & JWT tokens
- Emails, phone numbers, SSN, credit cards
- Proprietary code & confidential documents

**Once sent, this data leaves your control.** AI Privacy Vault solves this locally.

## ✨ Features

| Feature | Description |
|---------|-------------|
| **🔍 15+ PII Patterns** | API keys, emails, SSN, credit cards, JWTs, private keys, connection strings, IPs |
| **🤖 AI-Enhanced NER** | Transformers.js (BERT-base-NER) detects names, orgs, locations |
| **🛡️ Local Redaction** | Replaces with tokens `[OPENAI_KEY_1]`, `[EMAIL_2]` — originals encrypted |
| **🔐 AES-GCM Encryption** | Web Crypto API, PBKDF2 (200k iterations), per-entry salt + IV |
| **💾 IndexedDB Vault** | Persistent, survives restarts, works offline |
| **🔍 Search & Restore** | Full-text search on redacted text, decrypt on-demand |
| **📤 Export/Import** | Encrypted JSON backup — portable across devices |
| **📱 PWA Ready** | Installable, offline via Service Worker |
| **⌨️ Shortcuts** | `Ctrl+Enter` = redact & copy, `Esc` = close modals |

## 🚀 Quick Start

### Deploy Free (30 seconds)
```bash
# 1. Fork this repo
# 2. Settings → Pages → Deploy from main branch
# 3. Visit: https://yourusername.github.io/ai-privacy-vault/
