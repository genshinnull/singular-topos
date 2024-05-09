$(function () {

    var imgpre = $('#IMGPRE').val()

    document.title = txt.Title[lang]

    var avid = $('#MONSTERID').val()
    if (!avid) avid = $('#MONSTER').val()

    if (lang == 'EN') {$('body').css('font-family', "'Segoe UI', sans-serif")}
    else {$('body').css('font-family', "'Microsoft YaHei', sans-serif")}

    $('h3 .title').html(txt.Title[lang] + "<color style='font-size: 28px;'><br><b>" + VER_SR + "</b></color>")
    $('h3 .title').attr('href', (lang == 'CH') ? '/?game=SR' : '/en?game=SR')
    $('h3 .subtitle').html(txt.Subtitle[lang]);
    $('h3 .lang').html(txt.Home_Lang.replaceAll("'>", `${window.location.hash}'>`))
    $('h3 .lang').hide()
    $('h3 .links').render([
        {
            img: imgpre + 'images/menu.png',
            class: '_menu_'
        },
        {
            img: imgpre + 'images/translate.png',
            class: '_translate_'
        }
    ]);
    if (!avid && window.location.hash) avid = window.location.hash.replace('#_', '')
    if (window.location.hash) window.location.hash = ''

    $('body').on('click', '._menu_', function () {
        popLinks(lang)
    })

    var EG = $('#EG').val() ? parseInt($('#EG').val()) : 1
    var HLG = $('#HLG').val() ? parseInt($('#HLG').val()) : 1
    var DEF = $('#DEF').val() ? parseInt($('#DEF').val()) : 1000
    var LV = $('#LEVEL').val() ? parseInt($('#LEVEL').val()) : 95
    refreshStats()
    var IS_DMG = 0
    if ($('#DEF').val()) IS_DMG = 1
    var cm = 114514
    var skill_phase = 0

    var show_sch = 0
    var si = 0

    var has_2 = 0
    var m_s = 0

    let script_computer = document.createElement('script')
    script_computer.src = '/data/' + lang3 + '/Monster_1.js'
    document.head.append(script_computer)
    script_computer.onload = begin

    var ojb = document.getElementsByTagName("container")
    ojb[0].addEventListener("scroll", update)

    function begin() {

        let script_2 = document.createElement('script')
        script_2.src = '/data/' + lang3 + '/MonsterSkill.js'
        document.head.append(script_2)
        script_2.onload = function () {
            m_s = 1
            if (cm != 114514) renderSkill(cm)
            
            let script_computer_2 = document.createElement('script')
            script_computer_2.src = '/data/' + lang3 + '/Monster_2.js'
            document.head.append(script_computer_2)
            script_computer_2.onload = function () {
                has_2 = 1
            }
        }

        $('container').render({
            template: [
                {
                    div: [
                        {
                            p: '+',
                            style: {
                                color: '#ff0000',
                                'font-size': '40px',
                                'margin-top': '10px',
                                'margin-bottom': '-10px',
                                'line-height': '38px',
                                'text-align': 'center',
                                'cursor': 'pointer'
                            },
                            class: 'toggle'
                        },
                        {
                            section: {
                                schedule: `[[Name]]`,
                                data: _kingdoms,
                                a: {
                                    class: function (d) {
                                        return ((d.data._id == 9999) ? 'active' : '') + ((d.data._id == 9999 || _focus.includes(d.data._id)) ? '' : ' shh')
                                    }
                                },
                                event: {
                                    click: function (d) {
                                        if ($(d.sender).hasClass('active')) {
                                            return;
                                        }
                                        $(d.sender).addClass('active').siblings('schedule').removeClass('active');
                                        monsterRender(d.org_data._id);
                                    }
                                }
                            }
                        },
                        {
                            hr: '',
                            style: {
                                'margin-bottom': '0px'
                            }
                        },
                        {
                            div: [],
                            class: 'monster_card_area'
                        }
                    ],
                    class: 'content'
                },
                {
                    divv: '',
                    class: 'area_2'
                }
            ]
        })

        if (!show_sch) {
            $('.shh').hide()
        }

        monsterRender(9999)

        if (avid) tryPop(avid)

        $('body').addClass('bg')
    }

    function monsterRender(kid) {
        if (kid == 1000) {
            if (has_2) {
                monsterRenderAfter(kid)
            } else {
                $(".lt").show()
                var ou = setInterval(function () {
                    if (has_2) {
                        $(".lt").hide()
                        monsterRenderAfter(kid)
                        clearInterval(ou)
                    }
                }, 200)
            }
        } else {
            monsterRenderAfter(kid)
        }
    }

    function monsterRenderAfter(kid) {
        $('.monster_card_area').empty()
        _monsterlist.forEach(function (t_0, ind) {
            var t = _monster[t_0]
            if (kid != 1000 && !t) return
            if (kid == 1000) {
                show = true
                if (!t) t = _monster_2[t_0]
            } else if (kid == 1001) {
                show = t.IsBug
            } else if (kid == 1002) {
                show = t.IsComplete
            } else if (kid == 1003) {
                show = t.IsIllusion
            } else if (kid == 9999) {
                show = t.New
            } else if (kid == 7000) {
                show = t._id.toString()[0] == "7"
            } else if (kid == 99) {
                show = (t.Camp == 0) && (t._id < 9999999)
            } else {
                show = (t.Camp == kid) && (t._id < 9999999)
            }
            if (show) {
                $('.monster_card_area').render({
                    template: {
                        div: [
                            {
                                p: t.Name,
                                style: {
                                    'font-weight': 'bold'
                                },
                                class: 'avatar-name'
                            },
                            {
                                img: imgpre + `images/${t.Figure}`,
                                class: 'avatar-head',
                                event: {
                                    error: function (d) {
                                        $(d.sender).hide()
                                    }
                                },
                                a: {
                                    loading: 'lazy'
                                }
                            },
                            {
                                div: [
                                    {
                                        img: function (k) {
                                            return imgpre + 'images/Element/' + k.data + '.png'
                                        },
                                        style: {
                                            width: '13%',
                                            'min-width': '19px',
                                            margin: '0px 2px',
                                        },
                                        data: t.Weak
                                    },
                                    {
                                        span: '<b><color style="color:#99ffff;">' + (t.Stats ? t.Stats.Stance.toFixed(0) : '') + '</color></b>',
                                        class: 'avatar-stat',
                                        style: {
                                            'margin': '0 0 0 8px',
                                            'line-height': '1',
                                            'display': 'flex',
                                            'flex-direction': 'column',
                                            'justify-content': 'center'
                                        }
                                    },
                                ],
                                style: {
                                    display: 'flex',
                                    'justify-content': 'center',
                                    'flex-wrap': 'wrap',
                                    'margin': '10px -10px 0px',
                                },
                            },
                            {
                                p: [
                                    {
                                        span: [
                                            {
                                                img: imgpre + 'images/Misc/_HP.png',
                                                class: 'avatar-staticon'
                                            },
                                            '<b><color style="color:#f29e38;">' + t.Stats.HP.toString() + '</color></b>' + ((t.HPCount && t.HPCount > 1) ? ('×' + t.HPCount) : '')
                                        ],
                                        class: 'avatar-stat'
                                    },
                                ],
                                when: t.Stats
                            },
                        ],
                        class: 'avatar-card hover-shadow',
                        a: {
                            'data-id': t._id
                        }
                    }
                })
            }
        })
    }

    function popMons(ind) {
        var me = _monster[ind]
        if (!me) me = _monster_2[ind]
        poplayer_([
            {
                div: {
                    section: function (k) {
                        var shown = 0
                        txt.Mon_Head.forEach(function (t, i) {
                            if (i == 1) {
                                if (me.Csxylic && lang == "CH") shown += 1
                            } else if (i == 3) {
                                if (me.Status && me.Status.length) shown += 1
                            } else {
                                shown += 1
                            }
                        })
                        if (shown < 3 && window.innerWidth > 500) shown = 3
                        txt.Mon_Head.forEach(function (t, i) {
                            $(k.container).render({
                                schedule: t[lang],
                                class: 'mon_head_option' + (i ? '' : ' active'),
                                a: {
                                    'data-id': i + 1,
                                    'data-tu': t.EN
                                },
                                event: {
                                    click: function (d) {
                                        if ($(d.sender).hasClass('active')) {
                                            return;
                                        }
                                        $(d.sender).addClass('active').siblings('schedule').removeClass('active');
                                        poptyp = parseInt($(d.sender).attr('data-id'))
                                        if (poptyp != 2) {
                                            $('.mon_csx').hide()
                                        }
                                        if (poptyp == 1) {
                                            renderBasic(me)
                                        } else if (poptyp == 2) {
                                            $('.mon_body').empty()
                                            $('.mon_csx').show()
                                        } else if (poptyp == 3) {
                                            renderDMG()
                                        } else {
                                            renderStatus(me.Status)
                                        }
                                    }
                                },
                                when: function () {
                                    if (i == 1) {
                                        if (me.Csxylic && lang == "CH") return true
                                        return false
                                    }
                                    if (i == 3) {
                                        if (me.Status && me.Status.length) return true
                                        return false
                                    }
                                    return true
                                },
                                style: {
                                    width: 'calc((100% - ' + (shown * 40) + 'px) / ' + shown + ')'
                                }
                            })
                        })
                    }
                },
                class: 'mon_head'
            },
            {
                div: '',
                class: 'mon_body'
            },
            {
                div: {
                    img: imgpre + (me.Csxylic ? ('SREnemyChart/' + me.Csxylic + '.png') : ('images/Misc/a.png')),
                    style: {
                        'max-width': '100%',
                        'max-height': '600px',
                    }
                },
                class: 'mon_csx',
                style: {
                    display: 'none',
                    'margin-top': '-20px'
                }
            }
        ], me._id)
        renderBasic(me)
    }

    function renderBasic(cur_mon) {
        cm = cur_mon
        $('.mon_body').empty().render({
            template: [
                {
                    div: [
                        {
                            div: cur_mon.Name,
                            class: 'a_section_head',
                            style: {
                                'text-align': 'center',
                                'padding-top': '10px'
                            }
                        },
                        {
                            div: [
                                {
                                    span: {
                                        img: function (k) {
                                            return imgpre + 'images/Element/' + k.data + '.png'
                                        },
                                        class: 'elem_',
                                        style: {
                                            'vertical-align': 'middle'
                                        },
                                        data: cur_mon.Weak
                                    },
                                    style: {
                                        display: 'flex',
                                        'flex-direction': 'row',
                                        'justify-content': 'center'
                                    }
                                },
                                {
                                    div: {
                                        img: imgpre + 'images/' + cur_mon.Figure,
                                        class: 'figure',
                                        event: {
                                            error: function (d) {
                                                $(d.sender).remove()
                                            }
                                        },
                                    },
                                    when: cur_mon.Figure != undefined,
                                    style: {
                                        display: 'flex',
                                        'flex-direction': 'row',
                                        'justify-content': 'center'
                                    }
                                },
                                {
                                    div: {
                                        img: imgpre + 'images/' + cur_mon.Icon,
                                        height: '80px',
                                        event: {
                                            error: function (d) {
                                                $(d.sender).remove()
                                            }
                                        }
                                    },
                                    when: cur_mon.Figure == undefined,
                                    style: {
                                        display: 'flex',
                                        'flex-direction': 'row',
                                        'justify-content': 'center'
                                    }
                                },
                                {
                                    p: 'ID ' + cur_mon._id,
                                    style: {
                                        'margin': '0px',
                                        'font-size': '13px',
                                        'font-weight': 'bold',
                                        'color': '#fff',
                                        'text-align': 'center'
                                    }
                                },
                                {
                                    p: cur_mon.Desc,
                                    style: {
                                        'margin': '0px',
                                        'text-align': 'center'
                                    }
                                },
                                {
                                    div: function (k) {
                                        elemlist.forEach(function (e) {
                                            if (!cur_mon.RESBase[e]) return
                                            $(k.container).render({
                                                div: [
                                                    {
                                                        img: imgpre + 'images/Element/' + e + '.png',
                                                        class: 'statpageicon'
                                                    },
                                                    {
                                                        span: cur_mon.RESBase[e] ? (parseInt(cur_mon.RESBase[e] * 100) + '%') : '0%'
                                                    }
                                                ],
                                                class: 'weakness_single'
                                            })
                                        })
                                    },
                                    class: 'weakness',
                                    style: {
                                        'margin-top': '18px',
                                        'border-top': '1px solid #DDDDDD',
                                        'padding-top': '8px',
                                        'padding-bottom': '2px',
                                        'margin-bottom': '0',
                                    }
                                },
                                {
                                    div: function (k) {
                                        debufflist.forEach(function (e) {
                                            if (cur_mon.DebuffRES && cur_mon.DebuffRES[e.ID]) {
                                                if (cur_mon.DebuffRES[e.ID] != 1) {
                                                    var res = parseInt(cur_mon.DebuffRES[e.ID] * 100) + '%'
                                                } else {
                                                    var res = txt.Immune[lang]
                                                }
                                                $(k.container).render({
                                                    template: {
                                                        div: [
                                                            {
                                                                img: imgpre + 'images/Debuff/' + e.Icon + '.png',
                                                                class: 'statpageicon'
                                                            },
                                                            {
                                                                span: e.Name[lang3]
                                                            },
                                                            {
                                                                span: res,
                                                                style: {
                                                                    'padding-left': '6px'
                                                                }
                                                            }
                                                        ],
                                                        class: 'weakness_single'
                                                    }
                                                })
                                            }
                                        })
                                    },
                                    when: cur_mon.DebuffRES,
                                    class: 'weakness',
                                    style: {
                                        'margin-bottom': '0',
                                        'border-top': '1px solid #DDDDDD',
                                        'padding-top': '8px',
                                        'padding-bottom': ''
                                    }
                                }
                            ],
                            class: 'a_section_content'
                        }
                    ],
                    class: 'a_section'
                },
                {
                    div: [
                        {
                            div: '',
                            class: 'a_section_head basestat',
                        },
                        {
                            div: [
                                {
                                    div: [],
                                    class: 'base_stat_table'
                                },
                                {
                                    div: [
                                        {
                                            span: txt.BaseStatInput[1][lang] + ' : ' + _curvedescrev[lang][HLG],
                                            style: {
                                                margin: 'auto 20px'
                                            }
                                        },
                                        {
                                            span: txt.BaseStatInput[2][lang] + ' : ' + EG,
                                            style: {
                                                margin: 'auto 20px'
                                            }
                                        },
                                    ],
                                    class: 'base_stat_input'
                                },
                                {
                                    input: '',
                                    a: {
                                        type: 'hidden',
                                        value: LV
                                    },
                                    class: 'base_stat_lv'
                                },
                                {
                                    input: '',
                                    a: {
                                        type: 'hidden',
                                        value: HLG
                                    },
                                    class: 'base_stat_hlg'
                                },
                                {
                                    input: '',
                                    a: {
                                        type: 'hidden',
                                        value: EG
                                    },
                                    class: 'base_stat_eg'
                                },
                            ],
                            class: 'a_section_content',
                            style: {
                                'border-top': '1px solid #DDDDDD'
                            }
                        }
                    ],
                    class: 'a_section'
                },
            ]
        })
        renderStat(cur_mon)
        if (m_s) renderSkill(cur_mon)
    }

    function renderSkill(cur_mon) {
        var already_ee = []
        $('.mon_body').render({
            template: {
                div: '',
                class: 'mon_body_'
            }
        })
        $('.mon_body_').empty()
        $('.mon_body_').render({
            p: txt.Chart_Subtitle[lang],
            class: 'cts'
        })
        if (IS_DMG) {
            $('.mon_body_').render({
                p: txt.MonLV[lang] + LV + '&nbsp;&nbsp;&nbsp;&nbsp;' + txt.AvatarDEF[lang] + DEF,
                class: 'dmg_show'
            })
        }
        var sk = cur_mon.Skills
        sk.forEach(function (skid) {
            var skill = _monsterskill[skid]
            if (!skill.Name.length) return
            $('.mon_body_').render({
                template: {
                    div: [
                        {
                            div: [
                                (skill.Threat ? "<color style='color:#f29e38;font-weight:normal;'>⚠ </color>" : '') + skill.Name,
                                {
                                    span: [
                                        {
                                            img: imgpre + 'images/AddProp/IconEnergyRecovery.png',
                                            style: {
                                                width: '26px',
                                                position: 'relative',
                                                top: '-2px'
                                            }
                                        },
                                        {
                                            span: '+' + (skill.SP ? skill.SP : 0).toFixed(0),
                                            style: {
                                                'font-size': '14px',
                                                color: '#fff',
                                                'font-weight': 'normal',
                                                float: 'right',
                                                'margin-left': '0px',
                                                'margin-right': '0px',
                                            },
                                        }
                                    ],
                                    style: {
                                        'margin-left': '10px',
                                        'margin-right': '5px',
                                        'margin-top': '3px',
                                        'margin-bottom': '-10px',
                                        float: 'right'
                                    },
                                    when: skill.SP
                                }
                            ],
                            class: 'a_section_head'
                        },
                        {
                            div: [
                                {
                                    p: txt.Phase[lang3] + skill.P,
                                    class: 'phase',
                                    when: (cur_mon.HPCount && (cur_mon.HPCount > 1))
                                },
                                {
                                    div: function () {
                                        var COL = elemcolor[skill.Elem]
                                        var dmg = skill.DMG ? skill.DMG : []
                                        var sss = skill.S ? skill.S : []
                                        if (dmg[0] != null) {
                                            var v1 = dmg[0]
                                        } else {
                                            var v1 = sss[0] ? sss[0] : 0
                                        }
                                        if (dmg[1] != null) {
                                            var v2 = dmg[1]
                                        } else {
                                            var v2 = sss[1] ? sss[1] : 0
                                        }
                                        if (dmg[2] != null) {
                                            var v3 = dmg[2]
                                        } else {
                                            var v3 = sss[2] ? sss[2] : 0
                                        }
                                        if (dmg[3] != null) {
                                            var v4 = dmg[3]
                                        } else {
                                            var v4 = sss[3] ? sss[3] : 0
                                        }
                                        if (dmg[4] != null) {
                                            var v5 = dmg[4]
                                        } else {
                                            var v5 = sss[4] ? sss[4] : 0
                                        }
                                        var vlist = [v1, v2, v3, v4, v5]
                                        if (IS_DMG) {
                                            var ignoredef = skill.DEFIgnore ? skill.DEFIgnore : 0
                                            var defcoeff = (10 * LV + 200) / (10 * LV + 200 + (1 - ignoredef) * DEF)
                                            var atk = cur_mon.Stats.ATK * _elitegroup[EG].AttackRatio * _hardlevelgroup[HLG][LV - 1].ATK + (cur_mon.StatsExtra ? (cur_mon.StatsExtra.ATK ? cur_mon.StatsExtra.ATK : 0) : 0)
                                            var s1 = '<color style="color:#' + COL +  ';"><b>' + Math.floor(v1 * atk * defcoeff) + '</b></color>'
                                            var s2 = '<color style="color:#' + COL +  ';"><b>' + Math.floor(v2 * atk * defcoeff) + '</b></color>'
                                            var s3 = '<color style="color:#' + COL +  ';"><b>' + Math.floor(v3 * atk * defcoeff) + '</b></color>'
                                            var s4 = '<color style="color:#' + COL +  ';"><b>' + Math.floor(v4 * atk * defcoeff) + '</b></color>'
                                            var s5 = '<color style="color:#' + COL +  ';"><b>' + Math.floor(v5 * atk * defcoeff) + '</b></color>'
                                        } else {
                                            var s1 = '<color style="color:#' + COL +  ';"><b>' + (v1 * 100).toFixed(1).replace('.0', '') + '%</b></color>'
                                            var s2 = '<color style="color:#' + COL +  ';"><b>' + (v2 * 100).toFixed(1).replace('.0', '') + '%</b></color>'
                                            var s3 = '<color style="color:#' + COL +  ';"><b>' + (v3 * 100).toFixed(1).replace('.0', '') + '%</b></color>'
                                            var s4 = '<color style="color:#' + COL +  ';"><b>' + (v4 * 100).toFixed(1).replace('.0', '') + '%</b></color>'
                                            var s5 = '<color style="color:#' + COL +  ';"><b>' + (v5 * 100).toFixed(1).replace('.0', '') + '%</b></color>'
                                        }
                                        var pre = skill.Desc.replaceAll("#", "</color>").replaceAll("@", "<color style='color:#ffcc44;'>").replaceAll("``", "<b>").replaceAll("`", "</b>").replaceAll("\n", "<br>").replaceAll("<br><br>", '<p style="height:0.7em;width:100%;margin:0;"> </p>')
                                        pre = pre.replaceAll('<1>', s1).replaceAll('<2>', s2).replaceAll('<3>', s3).replaceAll('<4>', s4).replaceAll('<5>', s5)
                                        //pre = pre.replaceAll('$1$', irnd(v1)).replaceAll('$2$', irnd(v2)).replaceAll('$3$', irnd(v3)).replaceAll('$4$', irnd(v4)).replaceAll('$5$', irnd(v5))
                                        //pre = pre.replaceAll('$1p$', prnd(v1)).replaceAll('$2p$', prnd(v2)).replaceAll('$3p$', prnd(v3)).replaceAll('$4p$', prnd(v4)).replaceAll('$5p$', prnd(v5))
                                        while (pre.includes('$')) {
                                            var start = pre.indexOf('$')
                                            var end = start + 1 + pre.substring(start + 1).indexOf('$')
                                            var separate = pre.substring(start, end).indexOf('*')
                                            if (separate == -1) {
                                                separate = pre.substring(start, end).indexOf('/')
                                                if (separate == -1) {
                                                    var coeff = 1
                                                    var param_index = pre.substring(start + 1, end)
                                                } else {
                                                    var coeff = 1 / parseFloat(pre.substring(start + separate + 1, end))
                                                    var param_index = pre.substring(start + 1, start + separate)
                                                }
                                            } else {
                                                var coeff = parseFloat(pre.substring(start + separate + 1, end))
                                                var param_index = pre.substring(start + 1, start + separate)
                                            }
                                            if (param_index.includes('p')) {
                                                var param_ = prnd(vlist[parseInt(param_index.replace('p', '')) - 1] * coeff * 100)
                                            } else {
                                                var param_ = irnd(vlist[parseInt(param_index) - 1] * coeff)
                                            }
                                            pre = pre.replaceAll(pre.substring(start, end + 1), param_)
                                        }
                                        if (skill.EE && skill.EE.length) {
                                            if (skill.NEE && (lang3 == 'CH' || lang3 == 'EN')) {
                                                return pre
                                            } else {
                                                skill.EE.forEach(function (u) {
                                                    if (already_ee.includes(u)) return
                                                    already_ee.push(u)
                                                    pre += '<p style="height:0.7em;width:100%;margin:0;"> </p><b><color style="color:#;">' + _ee[u].N + '</color></b><br>' + _ee[u].D
                                                })
                                                return pre
                                            }
                                        } else {
                                            return pre
                                        }
                                    },
                                    style: {
                                        'margin': '0'
                                    }
                                },
                                {
                                    p: '[ ' + (skill.S ? ((skill.S.toString() + ' ').replaceAll(",", " , ").replaceAll(".0 ", " ")) : "") + ' ]',
                                    class: 'phase',
                                    //when: (skill.S != undefined) && skill.S.length && !skill.Desc.includes("<1>") && !skill.Desc.includes("@") && !skill.Desc.includes("`") && !skill.Desc.includes("$"),
                                    when: (skill.S != undefined) && skill.S.length,
                                    style: {
                                        'margin-top': '5px',
                                        'margin-bottom': '0px'
                                    }
                                },
                            ],
                            class: 'a_section_content'
                        }
                    ],
                    class: 'a_section'
                }
            })
        })
        renderStatus(cur_mon.Status)
    }

    function renderDMG() {
        $('.mon_body').empty().render({
            template: [
                {
                    div: [
                        {
                            p: txt.MonsterDMG[0][lang]
                        },
                        {
                            input: '',
                            a: {
                                type: 'number',
                                placeholder: '1~100',
                                value: LV
                            },
                            class: 'input_lv'
                        }
                    ],
                    class: 'DMG_input'
                },
                {
                    div: [
                        {
                            p: txt.MonsterDMG[1][lang]
                        },
                        {
                            input: '',
                            a: {
                                type: 'number',
                                value: DEF
                            },
                            class: 'input_def'
                        }
                    ],
                    class: 'DMG_input'
                },
                {
                    div: [
                        {
                            p: txt.MonsterDMG[2][lang]
                        },
                        {
                            select: '',
                            options: _curvedesc[lang],
                            class: 'input_hlg',
                            value: HLG
                        }
                    ],
                    class: 'DMG_input'
                },
                {
                    div: [
                        {
                            p: txt.MonsterDMG[3][lang]
                        },
                        {
                            input: '',
                            a: {
                                type: 'number',
                                value: EG
                            },
                            class: 'input_eg'
                        }
                    ],
                    class: 'DMG_input'
                },
                {
                    div: {
                        button: txt.MonsterDMG_CTRL[0][lang],
                        class: 'input_calc'
                    },
                    class: 'DMG_input'
                },
                {
                    div: {
                        button: txt.MonsterDMG_CTRL[1][lang],
                        class: 'input_reset'
                    },
                    class: 'DMG_input'
                },
                {
                    div: [
                        {
                            p: txt.MonsterDEF[0][lang],
                            style: {
                                width: '100%',
                                'text-align': 'center'
                            }
                        },
                        {
                            img: imgpre + 'images/Misc/DEF_HSR.png',
                            style: {
                                width: '100%',
                                'max-width': '500px'
                            }
                        }
                    ],
                    class: 'DMG_Tut'
                },
                {
                    div: [
                        {
                            p: txt.MonsterDEF[1][lang],
                            style: {
                                width: '100%',
                                'text-align': 'center'
                            }
                        },
                        {
                            img: imgpre + 'images/Misc/DEF_GI.png',
                            style: {
                                width: '100%',
                                'max-width': '500px'
                            }
                        }
                    ],
                    class: 'DMG_Tut'
                }
            ]
        })
    }

    function renderStat(cur_mon) {
        getStats2()
        $('.basestat').empty().render([
            {
                span: {
                    span: '▼',
                    style: {
                        'font-size': '16px',
                        'line-height': '24px'
                    }
                },
                class: 'down',
            },
            {
                div: {
                    span: 'Lv' + LV,
                },
                style: {
                    margin: '0',
                    display: 'flex',
                    'flex-direction': 'column',
                    'justify-content': 'center'
                }
            }, 
            {
                span: {
                    span: '▲',
                    style: {
                        'font-size': '16px',
                        'line-height': '24px'
                    }
                },
                class: 'up',
            },
        ])
        var _eg = _elitegroup[EG]
        var _hlg = _hardlevelgroup[HLG][LV - 1]
        var _hp = cur_mon.Stats.HP * _hlg.HP * _eg.HPRatio + (cur_mon.StatsExtra ? (cur_mon.StatsExtra.HP ? cur_mon.StatsExtra.HP : 0) : 0)
        var _atk = cur_mon.Stats.ATK * _hlg.ATK * _eg.AttackRatio + (cur_mon.StatsExtra ? (cur_mon.StatsExtra.ATK ? cur_mon.StatsExtra.ATK : 0) : 0)
        var _def = cur_mon.Stats.DEF * _hlg.DEF * _eg.DefenceRatio + (cur_mon.StatsExtra ? (cur_mon.StatsExtra.DEF ? cur_mon.StatsExtra.DEF : 0) : 0)
        var _spd = cur_mon.Stats.SPD * _hlg.SPD * _eg.SpeedRatio + (cur_mon.StatsExtra ? (cur_mon.StatsExtra.SPD ? cur_mon.StatsExtra.SPD : 0) : 0)
        var _stance = cur_mon.Stats.Stance * _hlg.Stance * _eg.StanceRatio + (cur_mon.StatsExtra ? (cur_mon.StatsExtra.Stance ? cur_mon.StatsExtra.Stance : 0) : 0)
        var _res = _hlg.StatusRES + cur_mon.StatusRESBase
        var _prob = _hlg.StatusProb
        $('.base_stat_table').empty().render({
            template: [
                {
                    span: [
                        {
                            img: imgpre + 'images/AddProp/IconMaxHP.png',
                            class: 'statpageicon'
                        },
                        {
                            span: function () {
                                var s = '<color style="color:#f29e38">' + _hp.toFixed(0) + '</color>'
                                if (cur_mon.HPCount && cur_mon.HPCount > 1) {
                                    s += ' ×' + cur_mon.HPCount
                                }
                                return s
                            },
                            class: 'stat_num'
                        }
                    ],
                    class: 'stat_card'
                },
                {
                    span: [
                        {
                            img: function (k) {
                                return imgpre + 'images/Element/' + k.data + '.png'
                            },
                            class: 'statpageicon',
                            data: cur_mon.Weak,
                            style: {
                                margin: '0'
                            }
                        },
                        {
                            span: _stance.toFixed(0),
                            class: 'stat_num',
                            style: {
                                'margin-left': '7px'
                            }
                        }
                    ],
                    class: 'stat_card'
                },
                {
                    span: [
                        {
                            img: imgpre + 'images/AddProp/IconSpeed.png',
                            class: 'statpageicon'
                        },
                        {
                            span: _spd.toFixed(2),
                            class: 'stat_num'
                        }
                    ],
                    class: 'stat_card'
                },
                {
                    span: [
                        {
                            img: imgpre + 'images/AddProp/IconStatusResistance.png',
                            class: 'statpageicon'
                        },
                        {
                            span: (_res * 100).toFixed(1) + '%',
                            class: 'stat_num'
                        }
                    ],
                    class: 'stat_card'
                },
                {
                    span: [
                        {
                            img: imgpre + 'images/AddProp/IconStatusProbability.png',
                            class: 'statpageicon'
                        },
                        {
                            span: (_prob * 100).toFixed(1) + '%',
                            class: 'stat_num'
                        }
                    ],
                    class: 'stat_card'
                },
                /*{
                    span: [
                        {
                            img: imgpre + 'images/AddProp/IconDefence.png',
                            class: 'statpageicon'
                        },
                        {
                            span: _def.toFixed(0),
                            class: 'stat_num'
                        }
                    ],
                    class: 'stat_card'
                },
                {
                    span: [
                        {
                            img: imgpre + 'images/AddProp/IconAttack.png',
                            class: 'statpageicon'
                        },
                        {
                            span: _atk.toFixed(0),
                            class: 'stat_num'
                        }
                    ],
                    class: 'stat_card'
                },*/
            ]
        })
    }

    function getStats1() {
        LV = parseInt($('.input_lv').val())
        DEF = parseInt($('.input_def').val())
        HLG = parseInt($('.input_hlg').val())
        EG = parseInt($('.input_eg').val())
        refreshStats()
        $('.input_lv').val(LV)
        $('.input_def').val(DEF)
        $('.input_hlg').val(HLG)
        $('.input_eg').val(EG)
    }

    function getStats2() {
        LV = parseInt($('.base_stat_lv').val())
        HLG = parseInt($('.base_stat_hlg').val())
        EG = parseInt($('.base_stat_eg').val())
        refreshStats()
        $('.base_stat_lv').val(LV)
        $('.base_stat_hlg').val(HLG)
        $('.base_stat_eg').val(EG)
    }

    function refreshStats() {
        if (!_elitegroup[EG]) { EG = 1 }
        if (!_hardlevelgroup[HLG]) { HLG = 1 }
        if (!_hardlevelgroup[HLG][LV - 1]) { LV = _hardlevelgroup[HLG].length }
    }

    $('body').on('click', '.up', function () {
        $('.base_stat_lv').val(LV + 1)
        renderStat(cm)
    })

    $('body').on('click', '.down', function () {
        $('.base_stat_lv').val(LV - 1)
        renderStat(cm)
    })

    $('body').on('change', '', function () {
        renderStat(cm)
    })

    $('body').on('click', '.input_calc', function () {
        IS_DMG = 1
        getStats1()
        $(".mon_head_option[data-tu='Enemy']").click()
        $('popbody').scrollTop($('.basestat')[0].offsetTop - 80)
    })

    $('body').on('click', '.input_reset', function () {
        IS_DMG = 0
        $(".mon_head_option[data-tu='Enemy']").click()
    })

    $('body').on('click', '.avatar-card', function () {
        popMons(parseInt($(this).attr('data-id')))
    })

    $('body').on('click', '.toggle', function () {
        show_sch = 1 - show_sch
        if (show_sch) {
            $('.shh').show()
        } else {
            $('.shh').hide()
        }
    })

    function renderStatus(L) {
        if (!L) return
        if (!L.length) return
        $('.mon_body').render({
            hr: '',
            style: {
                margin: '0 0 15px',
                width: '100%',
                height: '1px',
                'background-color': 'black'
            }
        })
        L.forEach(function (skid) {
            var status = _status[skid]
            var typedesc = "<span style='font-size:14px;color:#fff;font-weight:bold;margin-left:10px;margin-right:5px;float:right;'>" + (status.Type ? ((status.Type == "Buff") ? txt.StatusType.Buff[lang] : txt.StatusType.Debuff[lang]) : txt.StatusType.Other[lang]) + "</span>"
            $('.mon_body').render({
                template: {
                    div: [
                        {
                            div: status.Name + typedesc,
                            class: 'a_section_head'
                        },
                        {
                            div: [
                                {
                                    span: txt.CanNotDispel[lang] + '<br>',
                                    when: function () {
                                        return status.CanNotDispel
                                    },
                                    style: {
                                        color: '#ffc870',
                                    }
                                },
                                {
                                    span: status.Desc
                                }
                            ],
                            class: 'a_section_content'
                        }
                    ],
                    class: 'a_section_small'
                }
            })
        })
    }

    function tryPop(monid) {
        if (_monster[monid]) {
            popMons(monid)
            return
        } else if (!_monsterlist.includes(parseInt(monid))) {
            return
        } else {
            if (has_2) {
                popMons(monid)
                return
            }
            $('.lt').show()
            var pu = setInterval(function () {
                if (has_2) {
                    $('.lt').hide()
                    clearInterval(pu)
                    popMons(monid)
                }
            }, 200)
        }
    }

    function rnd(x) {
        var y = x.toFixed(5)
        while (y.slice(-1) == "0") {
            y = y.slice(0, -1)
        }
        if (y.slice(-1) == ".") {
            y = y.slice(0, -1)
        }
        return y
    }

    function irnd(x) {
        return "<color style='color:#ffcc44;'>" + rnd(x) + "</color>"
    }

    function prnd(x) {
        return "<color style='color:#ffcc44;'>" + rnd(x) + "%</color>"
    }

    function poplayer_(T, h) {
        $('.area_2').empty().render([
            {
                section: {
                    p: txt.Back[lang],
                    style: {
                        margin: '0'
                    }
                },
                event: {
                    click: returnMain
                },
                class: 'mon_head',
                a: {
                    id: 'back_1',
                },
            },
            {
                section: [
                    {
                        p: txt.Back[lang],
                        style: {
                            margin: '0'
                        }
                    },
                    {
                        closeicon: '✕'
                    }
                ],
                event: {
                    click: returnMain
                },
                class: 'mon_head',
                a: {
                    id: 'back_2',
                },
            },
        ])
        $('.area_2').render(T)
        $('.area_2').show()
        $('.content').hide()
        $('.scroller').scrollTop($('h3').height())
        window.location.hash = '_' + h
        $('h3 .lang').html(txt.Home_Lang.replaceAll("'>", `${window.location.hash}'>`))
    }

    function update() {
        var ele = document.getElementById('back_1')
        if (!ele) return
        var vo = ele.getBoundingClientRect()
        var top = vo.top
        if (top < 0) {
            $('#back_2').show()
        } else {
            $('#back_2').hide()
        }
    }

    function returnMain() {
        $('.area_2').empty().hide()
        $('.content').show()
        $('container').scrollTop($('h3').height())
        window.location.hash = ''
        $('h3 .lang').html(`<a class='translate_' href='?lang=CH${window.location.hash}'><b>中文</b></a> | <a class='translate_' href='?lang=EN${window.location.hash}'><b>English</b></a> | <a class='translate_' href='?lang=JP${window.location.hash}'><b>日本語</b></a> | <a class='translate_' href='?lang=KR${window.location.hash}'><b>한국인</b></a>`)
    }

    window.onhashchange = function() {
        if (!window.location.hash.includes("_")) {
            returnMain()
        }
    }

})