const fastify = require('fastify')
const fs = require('fs')
const crypto = require('crypto')

const httpsOptions = {
  key: fs.readFileSync('./mb3admin.com.key'),
  cert: fs.readFileSync('./mb3admin.com.crt')
}

const app = fastify({
    logger: {
        transport: { target: 'pino-pretty' }
    },
    https: httpsOptions
})

app.register(require('@fastify/formbody'))
app.register(require('@fastify/cors'), {
    origin: "*"
})

const magic = "Ae3#fP!wi"
app.post('/admin/service/registration/validate', (req, rep) => {
    const { systemid, mac, feature, key, platform  } = req.body

    const verifyKey = crypto.createHash('md5').update(feature + systemid + magic).digest().toString('hex')
    
    return rep.send({
        registered: true,
        expDate: new Date(2524636799),
        lastChecked: Date.now(),
        isTrial: false,
        key: verifyKey
    })
})

app.post('/admin/service/registration/validateDevice', (req, rep) => {
    return rep.send({
        cacheExpirationDays: 9999999,
        status: true
    })
})

app.post('/admin/service/registration/getStatus', (req, rep) => {
    return rep.send({
        deviceStatus: 0,
        planType: '[Emby Premiere Cracked by lamadaemon]'
    })
})

app.listen({ port: 443, host: '0.0.0.0' })