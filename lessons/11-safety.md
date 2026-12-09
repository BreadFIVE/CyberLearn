---
id: safety
title: Staying Safe Online: Protecting Yourself
order: 11
icon: 🔐
accent: #7ee787
summary: The handful of habits that stop most real attacks on ordinary people: strong unique passwords, a second login step, updates, backups, spotting scams and knowing what to do when something goes wrong.
level: Beginner
---

## Start with yourself

The other lessons look at cyber security from the point of view of professionals: network engineers, testers, analysts and investigators. This one is about **you**. You already have a set of systems worth protecting: your email, your phone, your social media, your gaming accounts, your photos and, sooner or later, your bank account.

The good news is that most attacks on ordinary people are not clever. They rely on reused passwords, accounts with no second login step, phones that have not been updated, and people being rushed into clicking. A few calm habits block the great majority of them. This lesson covers those habits, explains *why* each one works using ideas from the rest of the course, and finishes with a plan for when something goes wrong.

> **Key idea:** You do not need to be a security expert to be hard to attack. Attackers who target the public look for the easiest victims. If your accounts are protected by a unique password **and** a second step, most of them simply move on.

## Which account matters most?

Before changing anything, think about which account an attacker would most like to take over. For almost everyone the answer is **your main email account**.

Your email is the master key to everything else. Nearly every site has a "forgot your password?" button that sends a reset link to your email. Whoever controls your inbox can reset the password on your social media, your shopping accounts and your games, and lock you out of all of them.

So protect accounts in this order:

1. **Your main email account.**
2. **Accounts that hold money** (banking apps, payment apps, accounts with a saved card).
3. **Your phone's own account** (the Apple or Google account that backs up and can wipe your phone).
4. **Social media and messaging**, where a takeover lets someone scam your friends in your name.
5. Everything else.

> **Tip:** If you only have ten minutes today, spend them on your email account: a long, unique password and a second login step. That one change protects everything that hangs off it.

## Passwords: length beats complexity

### How passwords get broken

It helps to know how attackers actually get passwords, because it tells you which defences matter.

| How it happens | What it means | What stops it |
|---|---|---|
| **Guessing** | Trying the obvious: `123456`, `password`, a pet's name, a football team | Anything that is not obvious |
| **Credential stuffing** | Taking usernames and passwords leaked from one site and trying them on hundreds of others | A **different** password on every site |
| **Cracking** | Taking a leaked database of password hashes and testing billions of guesses a second against it (see the Cryptography lesson) | A **long** password, and sites that use slow, salted hashing |
| **Phishing** | Tricking you into typing your password into a fake page (see the Social Engineering lesson) | Checking before you type, a password manager, and a second login step |

Notice that only one row is about how "strong" a password looks. The biggest danger for most people is **reuse**. If you use the same password everywhere, then one leak from a small, badly run website hands an attacker the key to your email.

### Worked example: counting the guesses

How long a password survives cracking depends on how many possible passwords an attacker has to try. Suppose an attacker has a leaked database protected by a *fast* hash, and a powerful computer that tries **10 billion guesses a second**.

| Password style | Possible passwords | Time to try them all |
|---|---|---|
| 8 lowercase letters | 26^8^ ≈ 209 billion | about 21 seconds |
| 8 random characters from all 94 keyboard symbols | 94^8^ ≈ 6.1 quadrillion | about 7 days |
| 4 random words from a list of 7,776 words | 7,776^4^ ≈ 3.7 quadrillion | about 4 days |
| 5 random words from the same list | 7,776^5^ ≈ 28 quintillion | about 90 years |
| 6 random words from the same list | 7,776^6^ ≈ 221 sextillion | about 700,000 years |

There are three lessons in that table.

* **Every extra piece multiplies the work.** One more random character multiplies the guesses by 94. One more random word multiplies them by 7,776. Length wins.
* **Random words are easier to remember** than random symbols, for similar strength. `velvet canyon pickle orbit` is easier to type and recall than `q7#Lm!2x`.
* **The words must be random.** The maths only works if the words are chosen by chance, for example by a dice game or a password manager's generator. A song lyric, a famous quote or your favourite team's players are in every attacker's guess list. So is `P@ssw0rd!`: swapping letters for symbols in a real word fools nobody, because cracking tools try those swaps automatically.

> **Remember:** These numbers assume a fast hash. Well-run sites use *slow* password hashing, which cuts an attacker from billions of guesses a second to thousands, and adds a salt so that every user has to be cracked separately. You cannot control how a site stores your password, which is exactly why a unique password on each site matters: a leak from one site then cannot hurt you anywhere else.

### What the UK's NCSC suggests

The National Cyber Security Centre (NCSC) suggests **three random words** as a memorable starting point for passwords you have to type yourself. For the two or three passwords that really matter, such as your email and your password manager, adding a fourth or fifth random word makes them far stronger for very little extra effort.

You do not need to change a good password every few months unless you think it has leaked. Forced regular changes tend to make people choose weaker, predictable passwords (`Summer2026!`, then `Autumn2026!`).

## Password managers: one strong password to remember

Nobody can remember a different long password for a hundred accounts. A **password manager** solves that. It is an app (often built into your phone or browser) that creates a long random password for every site, stores them all in an encrypted vault, and fills them in for you.

You only remember **one** strong passphrase: the one that unlocks the vault.

Password managers also give you quiet protection against phishing. A password manager fills in your password only on the real website it was saved for. If you land on `paypa1-login.example` instead of the real site, it will not offer to fill anything in, and that is a useful warning sign.

> **Careful:** The vault's own passphrase is now the most important password you have. Make it long (four or more random words), never use it anywhere else, and protect the account with a second login step.

## A second step: multi-factor authentication

A password is something you **know**. Multi-factor authentication (MFA), also called two-step verification, adds a second kind of proof, so a stolen password on its own is not enough.

| Factor | Example |
|---|---|
| Something you **know** | A password or PIN |
| Something you **have** | Your phone with an authenticator app, a security key |
| Something you **are** | A fingerprint or face scan, usually used to unlock the phone or key |

Not every second step is equally strong. From weakest to strongest:

1. **A code sent by text message.** Much better than nothing, but texts can be intercepted, and attackers sometimes trick phone companies into moving your number to their own SIM card.
2. **A code from an authenticator app.** The code is made on your phone and changes every 30 seconds. Better than a text, but you can still be tricked into typing it into a fake page.
3. **An approval prompt in an app.** Convenient, but beware **MFA fatigue**: attackers who already have your password send prompt after prompt, hoping you tap "Approve" to make them stop. Never approve a login you did not start.
4. **Passkeys and security keys.** These use public-key cryptography (see the Cryptography lesson). Your device holds a private key, and it will only answer a login challenge from the real website it was registered with, so there is nothing to type into a fake page. That makes them very resistant to phishing.

> **Key idea:** Whatever type you use, turn it on, starting with your email. And when you set it up, save the **recovery codes** somewhere safe (on paper, or in your password manager). They are your way back in if you lose your phone.

> **Careful:** A real company will **never** ask you to read out or forward a login code. If anyone asks you for one, even someone claiming to be a friend whose "code was sent to you by mistake", it is a scam. That code is the key to an account, possibly yours.

## Updates, apps and the devices you own

### Install updates

Software has bugs, and some of those bugs are security holes (vulnerabilities). When one is found, the maker fixes it and releases an update, often called a **patch**. The update notes are public, so as soon as a fix is released, attackers know what the hole was and start trying it on people who have not updated yet.

* Turn on **automatic updates** for your phone, computer, browser and apps.
* When your phone asks to restart for an update, let it, today rather than "later".
* Devices that no longer get updates (old phones, old laptops) become riskier every month. Avoid using them for banking or email.

### Be choosy about apps and downloads

* Install apps only from the official app store, and check the reviews and the developer name.
* Look at **permissions**. A torch app does not need your contacts or your location.
* Be very wary of "free" versions of paid games, cheats, mods and cracked software from random websites. These are one of the most common ways people's computers get infected with **malware**, such as programs that steal saved passwords and logged-in sessions.

### Lock your devices

Use a PIN or passcode on your phone (six digits or more, not your birthday), and turn on the setting that lets you find and remotely wipe it if it is lost.

## Backups: the cure for ransomware and accidents

Phones get lost, laptops get dropped in the bath, and ransomware locks files away. A **backup** is a copy of your important files kept somewhere else, so losing the original is an inconvenience, not a disaster.

A simple rule used by professionals is the **3-2-1 backup rule**:

* **3** copies of anything important (the original plus two backups),
* on **2** different kinds of storage (for example, your laptop and an external drive),
* with **1** copy somewhere else (for example, a cloud backup, or a drive kept at a relative's house).

For most students, turning on your phone's built-in cloud backup for photos, and occasionally copying coursework to a second place, covers most of it.

> **Try it:** Check today whether your phone's photos are actually being backed up, and when the last backup happened. Many people find out the hard way that it was switched off.

## Spotting scams

The Social Engineering lesson explains how attackers manipulate people. Here are the scams most often aimed at young people, and the one question that unmasks most of them.

| Scam | What it looks like |
|---|---|
| **Parcel and payment texts** | "Your parcel is held. Pay a £1.45 fee." The link goes to a fake page that collects card details |
| **"Hi Mum" or friend-in-trouble messages** | A message from a "new number" or a hacked account: "I've lost my phone, can you send money / a code?" |
| **Account recovery code scams** | "Sorry, I sent my code to your number by mistake, can you send it back?" The code is for *your* account |
| **Free gaming currency and skins** | "Log in here to claim free in-game currency." The page steals your gaming account |
| **Fake job and money-mule offers** | "Earn £500 a week, just let money pass through your bank account." This is money laundering, a serious crime, and the person who lends the account carries the risk |
| **Sextortion** | Someone builds trust, gets an intimate image or claims to have one, then demands money or more images |

Ask yourself: **is this message pushing me to act quickly, pay, or hand over a code or password?** If yes, stop and check by a different route: phone the person on a number you already know, or open the official app yourself instead of using the link.

> **Remember:** If someone is threatening you or trying to blackmail you with images, **it is not your fault**, and you are not in trouble. Do not pay and do not send anything more. Stop replying, keep the evidence, and tell an adult you trust. In the UK, Childline (0800 1111) and CEOP can help, and Childline's Report Remove service can help get images taken down.

## Your digital footprint and privacy

Everything you post adds to your **digital footprint**, the trail an investigator using OSINT techniques (see the OSINT lesson) could follow. Attackers use it to make scams convincing and to answer security questions ("What was your first school?").

* Set social accounts to **private** where you can, and review who can see your posts, your friends list and your tagged photos.
* Turn off **location sharing** you do not need, and remember that photos can carry location data in their metadata.
* Do not use real answers for security questions. Treat them like extra passwords and keep the answers in your password manager.
* Think before posting about where you are *right now*, school details, or anything that could be used to pretend to be you.

### Public Wi-Fi

Most websites and apps now use HTTPS, which encrypts the connection, so public Wi-Fi is far less risky than it once was. Still, be careful: check you are joining the real network (ask staff for its exact name), do not ignore browser certificate warnings, and save banking for your mobile data if you can.

## When something goes wrong

Everybody slips up sometimes. What matters is acting quickly. If you clicked a bad link, typed a password into a fake page, or think an account has been taken over:

1. **Do not panic, and do not hide it.** Speed limits the damage.
2. **Change the password** on that account, from a device you trust, and anywhere else you used the same password.
3. **Turn on MFA** if it was not already on, and **sign out of all other sessions** (most big services have this button in their security settings).
4. **Check the account's settings** for changes you did not make: a new recovery email or phone number, email forwarding rules, linked apps.
5. **Warn your friends** if your social or messaging account was used to message them.
6. **If money or card details are involved,** call your bank straight away using the number on the back of your card.
7. **Check whether your email has appeared in a known data breach** using a reputable checking service such as Have I Been Pwned, and change any passwords it flags.
8. **Report it.** In the UK, forward scam emails to **report@phishing.gov.uk**, forward scam texts to **7726**, and report fraud and cyber crime to the police through **Report Fraud** (the service that replaced Action Fraud). If you are under 18, tell a parent, carer or teacher too.

> **Key idea:** Reporting is not "telling tales". Each report helps take down scam websites and protects the next person who gets the same message.

## Your personal security checklist

Work through this list over the next week. Each line blocks a real, common attack.

| Do this | It stops |
|---|---|
| Give your email account a long, unique password and turn on MFA | Takeover of the account that resets all your others |
| Use a password manager, with a different password for every site | Credential stuffing after a leak |
| Turn on MFA everywhere it is offered, and save the recovery codes | Stolen or phished passwords being enough on their own |
| Turn on automatic updates for phone, computer, browser and apps | Attacks on known, already-fixed holes |
| Check your phone and cloud backups are working | Losing everything to theft, damage or ransomware |
| Make social accounts private and review location sharing | Scams built from your public information |
| Never share a login code, and never approve a login you did not start | Account recovery scams and MFA fatigue |
| Know how to report a scam | The same scam catching your friends |

## What to do next

Try the quiz, then pick the **two** checklist items you have not done yet and do them today. If you enjoyed this lesson, the Social Engineering lesson goes deeper into how scams are designed, the Cryptography lesson explains hashing and the public-key ideas behind passkeys, and the **Human Firewall** challenges in CyberQuest let you practise spotting phishing safely.

```quiz
Q: Which account is usually the most important one to protect first?
- Your gaming account
+ Your main email account
- Your music streaming account
- Your school timetable app
? Password reset links go to your email, so whoever controls your inbox can take over most of your other accounts.

Q: A website you used years ago is breached and its passwords leak. Why is password reuse the real danger?
- The leak automatically deletes your other accounts
+ Attackers try the leaked username and password on many other sites (credential stuffing)
- It only matters if the site was a bank
- Reused passwords are always shorter
? Credential stuffing is cheap and automated. A unique password on every site means one leak only affects that one site.

Q: An attacker can try 10 billion guesses a second against a fast hash. Roughly how long would it take to try every 8-letter lowercase password?
+ About 21 seconds
- About 21 hours
- About 21 years
- It is impossible
? 26^8 is about 209 billion possibilities. At 10 billion a second, that is about 21 seconds.

Q: Why are several random words a good choice for a password you have to remember?
- Because cracking tools cannot read English
+ Each extra random word multiplies the number of guesses needed, and words are easier to remember than random symbols
- Because websites prefer spaces
- Because swapping letters for symbols makes them unbreakable
? Length and randomness drive strength. Five random words from a 7,776-word list give about 28 quintillion possibilities.

Q: Which of these is the most resistant to phishing?
- A code sent by text message
- A code from an authenticator app
+ A passkey or hardware security key
- A security question
? Passkeys and security keys only answer login challenges from the real website they were set up for, so there is nothing to type into a fake page.

Q: You get five login approval prompts in a row that you did not start. What should you do?
- Approve one to make them stop
+ Deny them all and change your password, because someone has it
- Ignore it, it is a glitch
- Reply to the prompt asking who it is
? This is MFA fatigue. The attacker already has your password and is hoping you will approve by mistake.

Q: A "friend" messages: "I sent my login code to your number by mistake, can you forward it?" What is happening?
- A normal mix-up, so forward it
+ A scam: the code is very likely for your own account
- A bug in the messaging app
- A test from the school IT team
? Real companies and real friends never need your login codes. Sharing one hands over an account.

Q: What does the 3-2-1 backup rule say?
- Back up 3 times a day, for 2 weeks, on 1 drive
+ Keep 3 copies, on 2 kinds of storage, with 1 copy somewhere else
- Use 3 passwords, 2 phones and 1 laptop
- Delete backups after 3 months
? Three copies on two kinds of storage with one off-site survives theft, device failure and ransomware.

Q: Why should you install security updates soon after they appear?
- Updates make the battery last longer
+ Once a fix is released, attackers know about the hole and target devices that have not updated
- Old versions stop working after a day
- Updates delete malware from other people's devices
? Patches fix known vulnerabilities. The window between a fix and your update is when you are most exposed.

Q: Someone online threatens to share an image of you unless you pay. What is the best response?
- Pay quickly so it goes away
- Send another image to calm them down
+ Do not pay or reply, keep the evidence, and tell a trusted adult or a service such as Childline
- Delete all your accounts and tell nobody
? It is not your fault. Paying usually leads to more demands. Support services and the police can help, and images can often be taken down.
```

```glossary
Credential stuffing :: Trying usernames and passwords leaked from one site on many other sites, hoping people reused them.
Passphrase :: A password made of several random words, long enough to be strong but easy to remember.
Authenticator app :: A phone app that makes a short login code which changes every 30 seconds.
Passkey :: A login that uses a private key stored on your device instead of a password, and only works on the real website.
Security key :: A small physical device you plug in or tap to prove it is you when logging in.
MFA fatigue :: Flooding someone with login approval prompts, hoping they tap Approve by mistake.
Recovery codes :: One-time codes saved when setting up MFA, used to get back into an account if you lose your phone.
Patch :: An update that fixes a bug or security hole in software.
Malware :: Software designed to harm a device or steal from its user, such as viruses, spyware and ransomware.
Backup :: A copy of important files kept somewhere else, so they can be restored if the original is lost.
3-2-1 backup rule :: Keep 3 copies of important data, on 2 kinds of storage, with 1 copy kept somewhere else.
SIM swap :: Tricking a phone company into moving someone's number to an attacker's SIM card, so texts go to the attacker.
Money mule :: Someone who lets criminals pass stolen money through their bank account, which is a crime.
Sextortion :: Blackmail using intimate images, real or claimed, to demand money or more images.
```

```further
NCSC Cyber Aware | https://www.ncsc.gov.uk/cyberaware/home | The UK government's simple advice on passwords, 2-step verification, updates and backups.
Report Fraud | https://www.reportfraud.police.uk/ | The UK's national service for reporting fraud and cyber crime, which replaced Action Fraud.
NCSC: report a scam | https://www.ncsc.gov.uk/collection/phishing-scams | How to report scam emails, texts, websites and adverts.
Have I Been Pwned | https://haveibeenpwned.com/ | Check whether your email address has appeared in a known data breach.
Childline | https://www.childline.org.uk/ | Free, confidential support for under-19s, including help removing images shared online.
Get Safe Online | https://www.getsafeonline.org/ | Plain-English advice on staying safe online, for individuals and families.
```
