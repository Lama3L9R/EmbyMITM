# EmbyMITM

```
ALERT!! YOU SHOULD NEVER USE THIS PROJECT TO CRACK / PATCH / ILLEGALLY USE ANY SOFTWARE FROM EMBY
ALERT!! THIS PROJECT IS FOR EDUCATIONAL PURPOSES!*
ALERT!! THE CONSEQUENCES CAUSED BY THE USE OF THIS SOFTWARE SHALL BE BORNE BY THE USER
```

[![996.icu](https://img.shields.io/badge/link-996.icu-red.svg)](https://996.icu)
[![LICENSE](https://img.shields.io/badge/license-Anti%20996-blue.svg)](https://github.com/996icu/996.ICU/blob/master/LICENSE)

## How to use

Install nodejs, if you dont want to, rewrite the server in another language / tool you like, it's just about 50 lines of code.
Let's suppose you installed nodejs and want to use my server. Clone this repo, and in repo root directory, do this:

```
$ npm install
```

To start the server
```
$ node server
```

**YOU WILL NEED TWO FILES BEFORE START THE SERVER**

They are: the ssl certificates. Since we are doing MITM, you're going to
1. generate some certificates 
2. somehow make `mb3admin.com -> YOUR_SERVER_IP_HERE` (See below sections)
3. somehow make your system trust your root ca (See below sections)
4. most importantly: You have to do this BOTH on server and client!

## Generate Self-Signed keys

The following instructions will help you to generate the certificates.
The server will load `mb3admin.com.key` and `mb3admin.com.crt` from `./`.

```
# Gen root CA private key
$ openssl genpkey -algorithm RSA -out server.key -pkeyopt rsa_keygen_bits:4096

# Gen a 10yrs self signed CA Certificate
$ openssl req -x509 -new -nodes -newkey rsa:4096 -keyout rootCA.key -sha256 -days 3650 -out ca.crt

# Generate request
$ openssl req -new -key mb3admin.com.key -out mb3admin.com.csr -config server.cnf

# Signed the request with CA
# dont get expr too long (like 10yrs), apple is unhappy with 10yrs :/
$ openssl x509 -req -in mb3admin.com.csr -CA ca.crt -CAkey ca.key -CAcreateserial -out mb3admin.com.crt -days 365 -sha256 -extfile server.cnf -extensions v3_req
```

## Somehow make `mb3admin.com -> YOUR_SERVER_IP_HERE`

- Windows: Use hosts `C:\Windows\System32\drivers\etc\hosts`
- macOS: Use hosts `/etc/hosts`
- Linux: Use hosts `/etc/hosts`
- iOS: No way withou using VPN or jailbreak.
    + Most VPN client offers something like `Override DNS Entry`
    + Use it to map `mb3admin.com -> YOUR_SERVER_IP_HERE`
    + I am using Loon (Please sponsor me Loon)
    + Alternativly you can use Surge (Please also sponsor me Surge)
- Android: IDK how to do this w/o root or VPN.
    + I have root so I choose [bindhosts](https://github.com/bindhosts/bindhosts)
    + Surfboard (A VPN software) can do this via VPN as well


## Install root certificate to system

- On windows: Install root ca to `Trusted Root Certification Authorities`
- Linux: IDK, `google.com` pls
- macOS: 
    + Double click your certificate file, and open with keychain
    + Import that
    + Double click on the certificate you just imported in keychain app
    + Under `Trust`, just trust everything
- iOS:
    + Somehow download the certificate file to your phone
    + Somehow open that downloaded file
    + Goto Settings > General > VPN & Device Management to install that certificate
    + Goto Settings > General > About > Certificate Trust Settings to enable full trust
- Android:
    + Depends, but basically somewhere in your settings app
