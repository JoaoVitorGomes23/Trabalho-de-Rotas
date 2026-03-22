const express = require("express")
const router = express.Router()

router.get("/", (req, res) => {
    res.render('index', { css: 'index' })
})

router.get('/pagina1', (req, res) => {
    res.render('pagina1', { css: 'pagina1' })
})

router.get('/pagina2', (req, res) => {
    res.render('pagina2', { css: 'pagina2' })
})

module.exports = router