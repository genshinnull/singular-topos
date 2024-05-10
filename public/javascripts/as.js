$(function () {

    var imgpre = $('#IMGPRE').val()

    document.title = txt.Title[lang]

    if (lang == 'EN') { $('body').css('font-family', "'Segoe UI', sans-serif") }
    else { $('body').css('font-family', "'Microsoft YaHei', sans-serif") }

    $('h3 .title').html(txt.Title[lang] + "<color style='font-size: 28px;'><br><b>" + VER_SR + "</b></color>")
    $('h3 .subtitle').html(txt.Subtitle[lang]);
    $('h3 .lang').html(txt.Home_Lang)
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

    $('body').on('click', '._menu_', function () {
        popLinks(lang)
    })

    var EG = 1
    var HLG = 1
    var DEF = 2000
    var LV = 95
    //refreshStats()
    var IS_DMG = 1
    var cm = {}
    var HIDE_SHOW = 0

    var has_2 = 0

    let script_computer = document.createElement('script')
    script_computer.src = '/data/' + lang3 + '/AS.js'
    document.head.append(script_computer)
    script_computer.onload = begin

    function begin() {

        max_index = _chaosschedule.length
        cur_index = _chaosdict[$('#CID').val()]
        if (!cur_index) cur_index = 0

        cur_floor = $('#FID').val() ? (parseInt($('#FID').val()) - 1) : -1
        cur_floor_data = 0

        $('container').render({
            template: {
                div: [
                    {
                        p: txt.N_A[lang3],
                        style: {
                            'text-align': 'center',
                            'font-weight': 'bold',
                            'font-size': '1.6em',
                            'margin-bottom': '-10px',
                            'margin-top': '15px',
                        }
                    },
                    {
                        div: [
                            {
                                div: '◁',
                                class: 'v_l'
                            },
                            {
                                div: [
                                    {
                                        p: '',
                                        class: 'ver_text_name'
                                    },
                                    {
                                        p: '',
                                        class: 'ver_text_time'
                                    }
                                ],
                                class: 'ver_text hover-shadow'
                            },
                            {
                                div: {
                                    p: '▷'
                                },
                                class: 'v_r'
                            }
                        ],
                        class: 'ver'
                    },
                    {
                        div: [
                            {
                                div: '◁',
                                class: 'f_l'
                            },
                            {
                                div: '',
                                class: 'f_text'
                            },
                            {
                                div: '▷',
                                class: 'f_r'
                            }
                        ],
                        class: 'floor_select'
                    },
                    {
                        div: [
                            {
                                div: [
                                    {
                                        p: '',
                                        class: 'buff_name'
                                    },
                                    {
                                        p: '',
                                        class: 'buff_desc'
                                    }
                                ],
                                class: 'buff'
                            },
                            {
                                div: [
                                    {
                                        div: '',
                                        class: 'target_t'
                                    },
                                    {
                                        p: '',
                                        class: 'dpc'
                                    },
                                ],
                                class: 'target'
                            },
                        ],
                        class: 'info_area'
                    },
                    {
                        div: [
                            {
                                div: [
                                    {
                                        div: '',
                                        class: 'u_r'
                                    },
                                    {
                                        div: '',
                                        class: 'u_m'
                                    }
                                ],
                                class: 'u'
                            },
                            {
                                div: '',
                                class: 'u u_b',
                                style: {
                                    'border': 'none',
                                    'background-color': '#27363E',
                                    'color': '#dddddd'
                                }
                            },
                            {
                                div: '',
                                class: 'u u_b_b',
                                style: {
                                    'border': 'none',
                                    'background-color': '#27363E',
                                    'color': '#dddddd'
                                }
                            },
                            {
                                div: [
                                    {
                                        div: '',
                                        class: 'l_r'
                                    },
                                    {
                                        div: '',
                                        class: 'l_m'
                                    },
                                ],
                                class: 'l'
                            },
                            {
                                div: '',
                                class: 'l l_b',
                                style: {
                                    'border': 'none',
                                    'background-color': '#27363E',
                                    'color': '#dddddd'
                                }
                            },
                            {
                                div: '',
                                class: 'l l_b_b',
                                style: {
                                    'border': 'none',
                                    'background-color': '#27363E',
                                    'color': '#dddddd'
                                }
                            }
                        ],
                        class: 'u_l',
                        when: (window.innerWidth <= 800)
                    },
                    {
                        div: [
                            {
                                div: [
                                    {
                                        div: '',
                                        class: 'u_r'
                                    },
                                    {
                                        div: '',
                                        class: 'u_m'
                                    }
                                ],
                                class: 'u'
                            },
                            {
                                div: [
                                    {
                                        div: '',
                                        class: 'l_r'
                                    },
                                    {
                                        div: '',
                                        class: 'l_m'
                                    },
                                ],
                                class: 'l'
                            },
                            {
                                div: '',
                                class: 'u u_b',
                                style: {
                                    'border': 'none',
                                    'background-color': '#27363E',
                                    'color': '#dddddd'
                                }
                            },
                            {
                                div: '',
                                class: 'l l_b',
                                style: {
                                    'border': 'none',
                                    'background-color': '#27363E',
                                    'color': '#dddddd'
                                }
                            },
                            {
                                div: '',
                                class: 'u u_b_b',
                                style: {
                                    'border': 'none',
                                    'background-color': '#27363E',
                                    'color': '#dddddd'
                                }
                            },
                            {
                                div: '',
                                class: 'l l_b_b',
                                style: {
                                    'border': 'none',
                                    'background-color': '#27363E',
                                    'color': '#dddddd'
                                }
                            }
                        ],
                        class: 'u_l',
                        when: (window.innerWidth > 800)
                    },
                    {
                        div: {
                            div: '',
                            id: 'chart',
                        },
                        class: 'chart_container'
                    },
                    {
                        div: [
                            {
                                div: '◁',
                                class: 'f_l'
                            },
                            {
                                div: '',
                                class: 'f_text'
                            },
                            {
                                div: '▷',
                                class: 'f_r'
                            }
                        ],
                        class: 'floor_select under',
                        style: {
                            'margin-top': '30px'
                        }
                    },
                    {
                        div: [
                            {
                                div: '◁',
                                class: 'v_l'
                            },
                            {
                                div: [
                                    {
                                        p: '',
                                        class: 'ver_text_name'
                                    },
                                    {
                                        p: '',
                                        class: 'ver_text_time'
                                    }
                                ],
                                class: 'ver_text hover-shadow'
                            },
                            {
                                div: '▷',
                                class: 'v_r'
                            }
                        ],
                        class: 'ver under',
                        style: {
                            'margin-top': '10px',
                            'margin-bottom': '40px'
                        }
                    },
                ],
                class: 'content'
            }
        })

        writeVer()

        $('body').addClass('bg')

    }

    $('body').on('click', '.ver_text', function () {
        var pop = poplayer({
            header: '',
            width: '95%',
            template: [
                {
                    div: function (k) {
                        _chaosschedule.forEach(function (t, i) {
                            if (t.Time != ' - ') return
                            $(k.container).render({
                                p: '<b>' + t.Name + '</b><br>' + t.Time,
                                class: 'ver_text hover-shadow',
                                style: {
                                    width: '250px',
                                    'padding-left': '10px',
                                    'padding-right': '10px',
                                    'text-align': 'center',
                                    'line-height': '1.7'
                                },
                                event: {
                                    click: function () {
                                        pop.close()
                                        cur_index = i
                                        writeVer()
                                    }
                                }
                            })
                        })
                    },
                    style: {
                        display: 'flex',
                        'flex-wrap': 'wrap',
                        'justify-content': 'space-evenly'
                    }
                },
                {
                    div: function (k) {
                        _chaosschedule.forEach(function (t, i) {
                            if (t.Time == ' - ') return
                            $(k.container).render({
                                p: '<b>' + t.Name + '</b><br>' + t.Time,
                                class: 'ver_text hover-shadow',
                                style: {
                                    width: '250px',
                                    'padding-left': '10px',
                                    'padding-right': '10px',
                                    'text-align': 'center',
                                    'line-height': '1.7'
                                },
                                event: {
                                    click: function () {
                                        pop.close()
                                        cur_index = i
                                        writeVer()
                                    }
                                }
                            })
                        })
                    },
                    style: {
                        display: 'flex',
                        'flex-wrap': 'wrap',
                        'justify-content': 'space-evenly'
                    }
                }
            ]
        })
    })

    function writeVer() {
        if (mod(cur_index, max_index) < 4) {
            writeVerAfter()
        } else {
            if (has_2) {
                writeVerAfter()
                return
            }
            $('.lt').show()
            var ou = setInterval(function () {
                if (has_2) {
                    $('.lt').hide()
                    writeVerAfter()
                    clearInterval(ou)
                }
            }, 200)
        }
    }

    function writeVerAfter() {
        $('.ver_text_name').html(_chaosschedule[mod(cur_index, max_index)].Name)
        $('.ver_text_time').html(_chaosschedule[mod(cur_index, max_index)].Time)
        writeData()
    }

    function writeData() {
        cur_phase_data = _chaos[mod(cur_index, max_index)]
        cur_floor_data = lm(_chaos[mod(cur_index, max_index)].Floors, cur_floor)
        $('.dpc').html(txt.DPC_S_A[lang] + '<b><color style="color:#f29e38;">' + cur_floor_data.HPSingle + '</color></b>' + '<br>' + txt.DPC_M_A[lang] + '<b><color style="color:#f29e38;">' + cur_floor_data.HPMulti + '</color></b>')
        $('.f_text').html(cur_floor_data.Floor)
        var buff = _chaos[mod(cur_index, max_index)].Buff
        if (!buff) buff = cur_floor_data.Buff
        $('.buff_name').html(buff.Name)
        $('.buff_desc').html(buff.Desc)
        if (buff.Extra && buff.Extra.length) {
            buff.Extra.forEach(function (t) {
                var affix = ""
                if (t.DMG) {
                    var this_lv = cur_floor_data.Upper[0].Level
                    var this_hlg = cur_floor_data.Upper[0].HardLevelGroup ? cur_floor_data.Upper[0].HardLevelGroup : "1"
                    affix = '<b>' + Math.floor(t.DMG * _enviro[this_hlg][this_lv]) + '</b>'
                    if (t.Color) {
                        affix = `<color style='color:#${elemcolor[t.Color]}'>` + affix + '</color>'
                    }
                }
                $('.buff_desc').render({
                    p: '- ' + t.Name + ' ' + affix,
                    style: {
                        margin: '0'
                    }
                })
            })
        }
        $('.target_t').empty().render({
            template: {
                p: [
                    {
                        img: imgpre + 'images/Misc/Star.png',
                        class: 'star'
                    }, function (d) {
                        return d.data
                    }
                ],
                style: {
                    'line-height': '28px'
                }
            },
            data: cur_floor_data.Targets
        })
        var _lv = cur_floor_data.Upper[0].Level
        $('.u_r').empty().render({
            template: [
                {
                    div: [
                        {
                            p: txt.Recommended[0][lang] + ' Lv' + _lv
                        },
                        {
                            img: function (k) {
                                return imgpre + 'images/Element/' + k.data + '.png'
                            },
                            class: 'elem_',
                            data: cur_floor_data.ElemUpper,
                            a: {
                                loading: 'lazy'
                            }
                        },
                        {
                            p: txt.Chart_Subtitle[lang],
                            style: {
                                'font-size': '0.75em',
                                color: '#0066FF',
                                'margin-bottom': '27px'
                            }
                        },
                    ]
                }
            ]
        })
        $('.l_r').empty().render({
            template: [
                {
                    div: [
                        {
                            p: txt.Recommended[1][lang] + ' Lv' + _lv
                        },
                        {
                            img: function (k) {
                                return imgpre + 'images/Element/' + k.data + '.png'
                            },
                            class: 'elem_',
                            data: cur_floor_data.ElemLower,
                            a: {
                                loading: 'lazy'
                            }
                        },
                        {
                            p: txt.Chart_Subtitle[lang],
                            style: {
                                'font-size': '0.75em',
                                color: '#0066FF',
                                'margin-bottom': '27px'
                            }
                        },
                    ]
                }
            ]
        })
        $('.u_m').empty()
        $('.u_m').render({
            template: Lineup(cur_floor_data.Upper)
        })
        $('.l_m').empty()
        $('.l_m').render({
            template: Lineup(cur_floor_data.Lower)
        })
        $('.u_b').empty()
        $('.u_b').render({
            p: txt.AS_Mechanics[lang3],
            style: {
                'line-height': '1.7',
                'margin-bottom': '0',
                'font-weight': 'bold',
            },
            class: 'buff_name'
        })
        cur_phase_data.UC.forEach(function (v) {
            $('.u_b').render({
                p: '<b>' + v.Name + '</b><br>' + v.Desc,
                style: {
                    'line-height': '1.7',
                    'margin-bottom': '0',
                    'font-size': '0.9em'
                }
            })
        })
        $('.u_b_b').empty().render({
            p: txt.Choose_One[lang3],
            style: {
                'line-height': '1.7',
                'margin-bottom': '0',
                'font-weight': 'bold',
            },
            class: 'buff_name'
        })
        cur_phase_data.UB.forEach(function (v) {
            $('.u_b_b').render({
                p: '<b>' + v.Name + '</b><br>' + v.Desc,
                style: {
                    'line-height': '1.7',
                    'margin-bottom': '0',
                    'font-size': '0.9em'
                }
            })
        })
        $('.l_b').empty()
        $('.l_b').render({
            p: txt.AS_Mechanics[lang3],
            style: {
                'line-height': '1.7',
                'margin-bottom': '0',
                'font-weight': 'bold',
            },
            class: 'buff_name'
        })
        cur_phase_data.LC.forEach(function (v) {
            $('.l_b').render({
                p: '<b>' + v.Name + '</b><br>' + v.Desc,
                style: {
                    'line-height': '1.7',
                    'margin-bottom': '0',
                    'font-size': '0.9em'
                }
            })
        })
        $('.l_b_b').empty().render({
            p: txt.Choose_One[lang3],
            style: {
                'line-height': '1.7',
                'margin-bottom': '0',
                'font-weight': 'bold',
            },
            class: 'buff_name'
        })
        cur_phase_data.LB.forEach(function (v) {
            $('.l_b_b').render({
                p: '<b>' + v.Name + '</b><br>' + v.Desc,
                style: {
                    'line-height': '1.7',
                    'margin-bottom': '0',
                    'font-size': '0.9em'
                }
            })
        })

        var floor_name = $('.f_text').html()

        myChart = echarts.init(document.getElementById('chart'))
        var option = {
            title: {
                text: txt.Chart_Title_[lang].replace('#', floor_name),
                subtext: txt.Chart_Subtitle[lang],
                left: 'center',
                textStyle: {
                    color: '#000'
                },
                subtextStyle: {
                    color: '#2545ba'
                },
                top: '8%'
            },
            tooltip: {
                trigger: 'axis'
            },
            legend: {
                data: [txt.DPC_S_A[lang], txt.DPC_M_A[lang]],
                top: '20%'
            },
            grid: {
                left: '3%',
                right: '4%',
                top: '26%',
                containLabel: true
            },
            toolbox: {
                feature: {
                    saveAsImage: {}
                },
                right: '75%',
                top: '10%'
            },
            xAxis: {
                type: 'category',
                boundaryGap: true,
                data: _chaoshp[floor_name].Name,
                axisLabel: {
                    color: '#000',
                    padding: [5, 0],
                }
            },
            yAxis: {
                type: 'value'
            },
            series: [
                {
                    name: txt.DPC_S_A[lang],
                    type: 'line',
                    data: _chaoshp[floor_name].Single
                },
                {
                    name: txt.DPC_M_A[lang],
                    type: 'line',
                    data: _chaoshp[floor_name].Multi
                }
            ]
        }
        myChart.setOption(option)

        myChart.dispatchAction({
            type: 'showTip',
            dataIndex: _chaoshp[$('.f_text').html()].Index[_chaosschedule[mod(cur_index, max_index)]._id],
            seriesIndex: 1,
        })

    }

    $('body').on('click', '.v_r', function () {
        cur_index -= 1
        writeVer()
    })

    $('body').on('click', '.v_l', function () {
        cur_index += 1
        writeVer()
    })

    $('body').on('click', '.f_r', function () {
        cur_floor += 1
        writeData()
    })

    $('body').on('click', '.f_l', function () {
        cur_floor -= 1
        writeData()
    })

    $('body').on('mouseleave', '#chart', function () {
        myChart.dispatchAction({
            type: 'showTip',
            dataIndex: _chaoshp[$('.f_text').html()].Index[_chaosschedule[mod(cur_index, max_index)]._id],
            seriesIndex: 1,
        })
    })

    function Lineup(L) {
        var out = []
        L.forEach(function (l) {
            out.push(Stage(l))
        })
        return out
    }

    function Stage(l) {
        var waves = []
        l.Monsters.forEach(function (w, i) {
            waves.push(Wave(i, w, l.Level, l.HardLevelGroup, l.EliteGroup))
        })
        var temp = {
            div: [
                /*{
                    p: function (k) {
                        if (!l.EliteGroup) return ''
                        var out = []
                        if (l.EliteGroup.HP) out.push('<b>HP <color style="color:#cc0000">' + (l.EliteGroup.HP * 100).toFixed(1) + '%</color></b>')
                        if (l.EliteGroup.ATK) out.push('<b>ATK <color style="color:#cc0000">' + (l.EliteGroup.ATK * 100).toFixed(1) + '%</color></b>')
                        if (l.EliteGroup.DEF) out.push('<b>DEF <color style="color:#cc0000">' + (l.EliteGroup.DEF * 100).toFixed(1) + '%</color></b>')
                        if (l.EliteGroup.SPD) out.push('<b>SPD <color style="color:#cc0000">' + (l.EliteGroup.SPD * 100).toFixed(1) + '%</color></b>')
                        return out.join(" | ")
                    },
                    class: '',
                    when: (l.EliteGroup && !(!l.EliteGroup.HP && !l.EliteGroup.SPD && !l.EliteGroup.ATK && !l.EliteGroup.DEF)),
                    style: {
                        'text-align': 'center',
                        'font-size': '0.9em',
                        'margin-top': '-5px',
                        'margin-bottom': '15px',
                    }
                },*/
                {
                    div: waves,
                    class: 'stage_waves'
                }
            ],
            class: 'stage'
        }
        return temp
    }

    function Wave(i, w, stage_lv, stage_hlg, stage_eg) {
        var monsters = []
        w.forEach(function (t) {
            var me = _monster[t.ID]
            monsters.push({
                span: [
                    {
                        div: [
                            {
                                img: imgpre + 'images/' + me["1"],
                                class: 'monicon hasimg',
                                event: {
                                    load: function (d) {
                                        $(d.sender).siblings('.monnameload').hide()
                                    },
                                    error: function (d) {
                                        $(d.sender).css("opacity", "0")
                                        $(d.sender).removeClass('hasimg')
                                        $(d.sender).siblings('.hasimgname').removeClass('hasimgname')
                                        $(d.sender).parent().addClass('monicon')
                                    },
                                },
                                a: {
                                    loading: 'lazy'
                                }
                            },
                            {
                                div: {
                                    p: me["4"]
                                },
                                class: 'monnameload hasimgname'
                            },
                        ],
                        class: 'monleft'
                    },
                    {
                        div: [
                            {
                                span: {
                                    img: function (k) {
                                        return imgpre + 'images/Element/' + k.data + '.png'
                                    },
                                    class: 'elem',
                                    data: me["2"],
                                    a: {
                                        loading: 'lazy'
                                    }
                                },
                                class: 'monelem'
                            },
                            {
                                span: t.Stance.toString(),
                                class: 'monname',
                                style: {
                                    'margin-left': '5px',
                                    'position': 'relative',
                                    'bottom': '2px',
                                    'font-weight': 'bold'
                                }
                            },
                        ],
                        class: 'monbottom'
                    },
                    {
                        div: [
                            {
                                span: function () {
                                    var s = 'HP <b><color style="color:#cc0000;">' + t.HP.toString() + '</color></b>'
                                    if (me["3"] && me["3"] > 1) {
                                        s += '<b>×' + me["3"] + '</b>'
                                    }
                                    return s + (me["5"] ? ` <color style='color:#666;'>[${((stage_eg ? (stage_eg.HP ? stage_eg.HP : 1) : 1) * me["5"] * 100).toFixed(0)}%]</color>` : '')
                                },
                                class: 'monname'
                            },
                            {
                                br: ''
                            },
                            {
                                span: 'SPD <b><color style="color:#2545ba;">' + t.SPD.toString() + '</color></b>' + (me["6"] ? ` <color style='color:#666;'>[${((stage_eg ? (stage_eg.SPD ? stage_eg.SPD : 1) : 1) * me["6"] * 100).toFixed(0)}%]</color>` : ''),
                                class: 'monname'
                            },
                        ],
                        class: 'monright'
                    },
                ],
                class: 'monster_card hover-shadow',
                a: {
                    'data-id': t.ID,
                    'data-lv': stage_lv,
                    'data-hl': stage_hlg ? stage_hlg : 1,
                    'data-eg': stage_eg ? stage_eg.ID : 1
                }
            })
        })
        var temp = {
            div: [
                {
                    p: txt.Wave[i][lang],
                    class: 'wave_name'
                },
                {
                    div: monsters,
                    class: 'wave_monsters'
                }
            ],
            class: 'wave_wrap'
        }
        return temp
    }

    $('body').on('mouseenter', '.monster_card', function () {
        $(this).find('.hasimgname').show()
        $(this).find('.hasimg').css("opacity", "0.2")
    })

    $('body').on('mouseleave', '.monster_card', function () {
        $(this).find('.hasimgname').hide()
        $(this).find('.hasimg').css("opacity", "1")
    })

    $('body').on('click', '.monster_card', function () {
        window.open(`/sr/monster?lang=${lang3}&id=${$(this).attr('data-id')}&lv=${$(this).attr('data-lv')}&hlg=${$(this).attr('data-hl')}&eg=${$(this).attr('data-eg')}&def=1000`)
    })

    $('body').on('click', '.title', function () {
        HIDE_SHOW = 1 - HIDE_SHOW
        if (HIDE_SHOW) {
            $('.under').hide()
        } else {
            $('.under').show()
        }
    })

})