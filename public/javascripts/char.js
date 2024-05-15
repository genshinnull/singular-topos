$(function () {

    var no_skillicon = []

    $('h3 .lang').html(`<a class='translate_' href='?lang=CH${window.location.hash}'><b>中文</b></a> | <a class='translate_' href='?lang=EN${window.location.hash}'><b>English</b></a> | <a class='translate_' href='?lang=JP${window.location.hash}'><b>日本語</b></a> | <a class='translate_' href='?lang=KR${window.location.hash}'><b>한국인</b></a>`)

    var imgpre = $('#IMGPRE').val()
    var avid = $('#AVID').val()
    if (!avid && window.location.hash) avid = window.location.hash.replace('#_', '')
    if (window.location.hash) window.location.hash = ''

    document.title = txt.Title[lang]

    if (lang == 'EN') { $('body').css('font-family', "'Segoe UI', sans-serif") }
    else { $('body').css('font-family', "'Microsoft YaHei', sans-serif") }

    $('h3 .title').html(txt.Title[lang] + "<color style='font-size: 28px;'><br><b>" + VER_SR + "</b></color>")
    $('h3 .subtitle').html(txt.Subtitle[lang]);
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

    var a_w_r = 1
    var this_avatar = 0
    var this_weapon = 0
    var this_relic = 0
    var cur_avatar_page = 2

    var this_avatar_vers = 0
    var this_avatar_cur_ver = 0

    var this_weapon_vers = 0
    var this_weapon_cur_ver = 0

    var cur_rarity = '5'

    var cur_level = 80
    var cur_promote = 1

    var check_interval = 0
    var unchanged = 1
    
    var _relicitem = {}

    var loaded = []

    var diffCH = new Diff.Diff()
    diffCH.tokenize = function (v) {
        return v.split(/([^\x00-\x7F×])|(<br>)/)
    }
    var diffEN = new Diff.Diff()
    diffEN.tokenize = function (v) {
        return v.split(/( )|(<br>)/)
    }

    var ojb = document.getElementsByTagName("container")
    ojb[0].addEventListener("scroll", update)

    let script_computer = document.createElement('script')
    script_computer.src = '/data/' + lang3 + '/Avatar.js'
    document.head.append(script_computer)
    script_computer.onload = begin

    function begin() {
        
        Object.keys(_avatarskilltree).forEach(function (t) {
            loaded.push(parseInt(t))
        })
        Object.keys(_weapondesc).forEach(function (t) {
            loaded.push(parseInt(t))
        })
        console.log(loaded)
        
        cl_show = 0 
        if ($("#UPDATE").val() && $("#UPDATE").val() == 1) {
            cl_show = 1
        }
        up_show = 0 
        if ($("#UPDATE").val() && $("#UPDATE").val() == 2) {
            up_show = 1
        }
        hn_show = 0

        $('container').render({
            template: [
                {
                    div: [
                        {
                            section: [
                                {
                                    schedule: txt.Changelog[lang],
                                    click: function (p) {
                                        renderCL($('.changelog select').val() || 0)
                                        cl_show = 1 - cl_show
                                        up_show = 0
                                        hn_show = 0
                                        $('.up_all').hide()
                                        $('.hn_all').hide()
                                        if (cl_show) {
                                            show_cl()
                                        } else {
                                            hide_cl()
                                        }
                                    },
                                    style: {
                                        width: 'max-content',
                                        padding: '10px 20px',
                                        'font-weight': 'bold',
                                        border: '2px solid #df903b',
                                        'background-color': cl_show ? '#27363E' : '#fff',
                                        'color': cl_show ? '#ddd' : '#000',
                                    },
                                    class: '__cl'
                                },
                                {
                                    schedule: txt.Upcoming[lang],
                                    click: function (p) {
                                        renderUp()
                                        up_show = 1 - up_show
                                        cl_show = 0
                                        hn_show = 0
                                        $('.cl_all').hide()
                                        $('.hn_all').hide()
                                        if (up_show) {
                                            show_up()
                                        } else {
                                            hide_up()
                                        }
                                    },
                                    style: {
                                        width: 'max-content',
                                        padding: '10px 20px',
                                        'font-weight': 'bold',
                                        border: '2px solid #df903b',
                                        'background-color': up_show ? '#27363E' : '#fff',
                                        'color': up_show ? '#ddd' : '#000',
                                    },
                                    class: '__up'
                                },
                                {
                                    schedule: txt.HNotes[lang],
                                    click: function (p) {
                                        renderHN()
                                        hn_show = 1 - hn_show
                                        cl_show = 0
                                        up_show = 0
                                        $('.up_all').hide()
                                        $('.cl_all').hide()
                                        if (hn_show) {
                                            show_hn()
                                        } else {
                                            hide_hn()
                                        }
                                    },
                                    style: {
                                        width: 'max-content',
                                        padding: '10px 20px',
                                        'font-weight': 'bold',
                                        border: '2px solid #df903b',
                                        'background-color': hn_show ? '#27363E' : '#fff',
                                        'color': hn_show ? '#ddd' : '#000',
                                    },
                                    class: '__hn'
                                },
                            ],
                            class: 'cl'
                        },
                        {
                            div: [
                                {
                                    div: {
                                        select: '',
                                        options: cl_select,
                                        style: {
                                            border: '2px solid black',
                                            'border-radius': '5px'
                                        }
                                    },
                                    class: 'changelog'
                                },
                                {
                                    div: [],
                                    class: 'cl_data',
                                    style: {
                                        'margin-top': '16px'
                                    }
                                }
                            ],
                            class: 'cl_all',
                            style: {
                                display: cl_show ? '' : 'none',
                            }
                        },
                        {
                            div: [
                                {
                                    div: [],
                                    class: 'up_data',
                                    style: {
                                        'margin-top': '-4px'
                                    }
                                }
                            ],
                            class: 'up_all',
                            style: {
                                display: up_show ? '' : 'none'
                            }
                        },
                        {
                            div: [
                                {
                                    div: [],
                                    class: 'hn_data',
                                    style: {
                                        'margin-top': '-4px'
                                    }
                                }
                            ],
                            class: 'hn_all',
                            style: {
                                display: hn_show ? '' : 'none'
                            }
                        },
                        {
                            hr: '',
                            style: {
                                margin: '0 0 20px',
                            },
                            id: 'point1'
                        },
                        {
                            section: [
                                {
                                    schedule: {
                                        img: imgpre + 'images/Misc/IconAvatarDetail.png',
                                    },
                                    class: 'active _a'
                                },
                                {
                                    schedule: {
                                        img: imgpre + 'images/Misc/IconAvatarLightCone.png',
                                    },
                                    class: '_w'
                                },
                                {
                                    schedule: {
                                        img: imgpre + 'images/Misc/IconRelicFoot.png',
                                    },
                                    class: '_r1'
                                },
                                {
                                    schedule: {
                                        img: imgpre + 'images/Misc/IconAvatarRelic.png',
                                    },
                                    class: '_r2'
                                }
                            ],
                            class: 'a_w_r'
                        },
                        {
                            section: [
                                {
                                    schedule: '5★',
                                    class: 'active _r5',
                                    a: {
                                        'data-id': 5
                                    }
                                },
                                {
                                    schedule: '4★',
                                    class: '_r4',
                                    a: {
                                        'data-id': 4
                                    }
                                },
                                {
                                    schedule: '3★',
                                    class: '_r3',
                                    a: {
                                        'data-id': 3
                                    }
                                }
                            ],
                            class: 'rar'
                        },
                        {
                            div: [],
                            class: 'area'
                        }
                    ],
                    class: 'content'
                },
                {
                    popbodyy: '',
                    a: {
                        id: 'content_2'
                    },
                    class: 'content_2'
                },
            ]
        })

        $('.content_2').hide()
    
        if (avid) {
            avid = avid.replaceAll("_", "").replaceAll("-", "").replaceAll(" ", "").replaceAll("'", "").replaceAll("·", "").toUpperCase()
            if (avid == "CHANGE" || avid == "UPDATE") {
                renderCL($('.changelog select').val() || 0)
                cl_show = 1
                show_cl()
            }
            if (avid == "HIDDEN" || avid == "UPCOMING" || avid == "TEST" || avid == "FUTURE") {
                renderUp()
                up_show = 1
                show_up()
            }
            if (_search_avatar[avid] != undefined) {
                popAvatar(_search_avatar[avid])
            } else if (_search_weapon[avid] != undefined) {
                popWeapon(_search_weapon[avid])
            } else if (_search_relic[avid] != undefined) {
                popRelic(_search_relic[avid])
            }
        }
    
        listAvatar()

        if (cl_show) {
            renderCL($('.changelog select').val() || 0)
        }
        if (up_show) {
            renderUp()
        }

        $('body').addClass('bg')
    }

    function renderCL(v) {
        $('.cl_data').empty()
        var vn = cl_vers[v]
        var vo = cl_vers[v - 1] ? cl_vers[v - 1] : "v1"
        _diff_avatar.forEach(function (i, j) {
            var tname = _avatar[_search_avatar[i]].Name
            var tcolor = _avatar[_search_avatar[i]].Element
            var ticon = _avatar[_search_avatar[i]].Path
            var shows_1 = _changelog_avatar[i] ? _changelog_avatar[i][vn] : []
            if (!shows_1) shows_1 = []
            var shows = shows_1.concat(d_avatar(_avatar[_search_avatar[i]], vo, vn))
            if (!shows.length) return
            $('.cl_data').render({
                div: [
                    {
                        div: [
                            {
                                img: imgpre + `images/Paths/${ticon}.png`,
                                class: 'head_left_',
                            },
                            {
                                p: tname + `<span id='1_${j}' style='white-space:pre;'></span>`,
                                style: {
                                    color: tcolor ? ('#' + elemcolor[tcolor]) : '',
                                    'margin-left': '10px'
                                },
                                class: 'head_right hr_0',
                            }
                        ],
                        class: 'a_section_head head_withimg zhankai'
                    },
                    {
                        div: {
                            p: function (k) {
                                return k.data.replaceAll("#", "</color> ").replaceAll("@", "<color style='color:#f29e38'>").replaceAll("``", "<color style='color:#f29e38'><b>").replaceAll("`", "</b></color><br>").replaceAll("$", "#")
                            },
                            data: shows,
                            style: {
                                'margin-top': '20px'
                            }
                        },
                        class: 'a_section_content',
                        style: {
                            display: 'none'
                        }
                    },
                ],
                class: 'a_section'
            })
            $(`#1_${j}`).html(plus(shows.length))
        })
        _diff_weapon.forEach(function (i, j) {
            var tname = _weapon[_search_weapon[i]].Name
            var ticon = _weapon[_search_weapon[i]].Path
            var shows_1 = _changelog_avatar[i] ? _changelog_avatar[i][vn] : []
            if (!shows_1) shows_1 = []
            var shows = shows_1.concat(d_weapon(_weapon[_search_weapon[i]], vo, vn))
            if (!shows.length) return
            $('.cl_data').render({
                div: [
                    {
                        div: [
                            {
                                img: imgpre + `images/Paths/${ticon}.png`,
                                class: 'head_left_',
                            },
                            {
                                p: tname + `<span id='2_${j}' style='white-space:pre;'></span>`,
                                style: {
                                    'margin-left': '10px'
                                },
                                class: 'head_right hr_0',
                            }
                        ],
                        class: 'a_section_head head_withimg zhankai'
                    },
                    {
                        div: {
                            p: function (k) {
                                return k.data.replaceAll("#", "</color> ").replaceAll("@", "<color style='color:#f29e38'>").replaceAll("``", "<color style='color:#f29e38'><b>").replaceAll("`", "</b></color><br>").replaceAll("$", "#")
                            },
                            data: shows,
                            style: {
                                'margin-top': '20px'
                            }
                        },
                        class: 'a_section_content',
                        style: {
                            display: 'none'
                        }
                    },
                ],
                class: 'a_section'
            })
            $(`#2_${j}`).html(plus(shows.length))
        })
        var imgpath = [
            imgpre + 'images/GCG_UI/Monster.png',
            imgpre + 'images/Misc/IconRelicFoot.png',
            imgpre + 'images/Misc/IconAvatarRelic.png'
        ]
        var added = _changelog_veradd[vn] ? _changelog_veradd[vn] : []
        added.forEach(function (t, j) {
            if (!t._id) {
                $('.cl_data').render({
                    div: [
                        {
                            div: [
                                {
                                    img: imgpath[t.Icon ? t.Icon : 0],
                                    class: 'head_left_',
                                },
                                {
                                    p: t.Name + `<span id='3_${j}' style='white-space:pre;'></span>`,
                                    style: {
                                        'margin-left': '10px'
                                    },
                                    class: 'head_right hr_0',
                                }
                            ],
                            class: 'a_section_head head_withimg zhankai'
                        },
                        {
                            div: {
                                p: function (k) {
                                    return k.data.replaceAll("#", "</color> ").replaceAll("@", "<color style='color:#f29e38'>").replaceAll("``", "<color style='color:#f29e38'><b>").replaceAll("`", "</b></color><br>").replaceAll("$", "#")
                                },
                                data: t.Notes,
                                style: {
                                    'margin-top': '20px'
                                }
                            },
                            class: 'a_section_content',
                            style: {
                                display: 'none'
                            }
                        },
                    ],
                    class: 'a_section'
                })
                $(`#3_${j}`).html(plus(t.Notes.length))
            } else {
                $('.cl_data').render({
                    div: [
                        {
                            div: [
                                {
                                    img: imgpath[0],
                                    class: 'head_left_',
                                },
                                {
                                    p: t.Name + `<span id='4_${j}' style='white-space:pre;'></span>`,
                                    style: {
                                        'margin-left': '10px'
                                    },
                                    class: 'head_right hr_0',
                                }
                            ],
                            class: 'a_section_head head_withimg zhankai'
                        },
                        {
                            div: [
                                {
                                    p: '<b>ID ' + t._id + '</b>',
                                    style: {
                                        'margin-top': '5px'
                                    },
                                },
                                {
                                    p: t.HP ? (`<img src="${imgpre + 'images/Misc/_HPBIG.png'}" class="climg_"> <b>` + t.HP[0] + `</b> <color style='color:#f29e38'><color style="margin-left:5px;margin-right:5px">→</color></color> <b>` + t.HP[1] + '</b>') : '',
                                    style: {
                                        'margin-top': '5px'
                                    },
                                    when: t.HP
                                },
                                {
                                    p: t.SPD ? (`<img src="${imgpre + 'images/Misc/_SPDBIG.png'}" class="climg_"> <b>` + (t.SPD[0] * 1.2).toFixed(0) + `</b> <color style='color:#f29e38'><color style="margin-left:5px;margin-right:5px">→</color></color> <b>` + (t.SPD[1] * 1.2).toFixed(0) + '</b><color style="margin-left:8px">(Lv82)</color>') : '',
                                    style: {
                                        'margin-top': '5px'
                                    },
                                    when: t.SPD && (t.Rank == 1)
                                },
                                {
                                    p: t.SPD ? (`<img src="${imgpre + 'images/Misc/_SPDBIG.png'}" class="climg_"> <b>` + (t.SPD[0] * 1.32).toFixed(0) + `</b> <color style='color:#f29e38'><color style="margin-left:5px;margin-right:5px">→</color></color> <b>` + (t.SPD[1] * 1.32).toFixed(0) + '</b><color style="margin-left:8px">(Lv95)</color>') : '',
                                    style: {
                                        'margin-top': '5px'
                                    },
                                    when: t.SPD && (t.Rank == 0)
                                },
                                {
                                    p: function (o) {
                                        if (!t.Stance) return
                                        if (!t.Stance.length) return
                                        var out_o = ""
                                        t.Stance[0][1].forEach(function (s) {
                                            out_o += `<img src="${imgpre}images/Element/${s}.png" class="climg_">`
                                        })
                                        out_o += ' <b>' + t.Stance[0][0].toFixed(0) + '</b> '
                                        var out_n = ""
                                        t.Stance[1][1].forEach(function (s) {
                                            out_n += `<img src="${imgpre}images/Element/${s}.png" class="climg_">`
                                        })
                                        out_n += ' <b>' + t.Stance[1][0].toFixed(0) + '</b> '
                                        return out_o + ` <color style='color:#f29e38'><color style="margin-left:5px;margin-right:5px">→</color></color> ` + out_n
                                    },
                                    style: {
                                        'margin-top': '5px'
                                    },
                                    when: t.Stance
                                }
                            ],
                            class: 'a_section_content',
                            style: {
                                display: 'none'
                            }
                        },
                    ],
                    class: 'a_section'
                })
                var cnt_ = 0
                if (t.HP) cnt_ += 1
                if (t.SPD) cnt_ += 1
                if (t.Stance) cnt_ += 1
                $(`#4_${j}`).html(plus(cnt_))
            }
        })
    }

    function d_avatar(av_data, vo, vn) {
        var oo = {}
        var nn = {}
        var out = []
        for (it in av_data.Skills) {
            id = av_data.Skills[it]
            oo = _avatarskill[id][vo]
            nn = _avatarskill[id][vn]
            var this_contents = ""

            var obp = oo.BP ? oo.BP : 0
            var nbp = nn.BP ? nn.BP : 0
            if (obp != nbp) {
                this_contents += `<br><img src="${imgpre + 'images/Misc/PointBPFull.png'}" class="climg">` + ((obp >= 0) ? ('+' + obp) : obp) + ` @<color style="margin-left:5px;margin-right:5px">→</color># <img src="${imgpre + 'images/Misc/PointBPFull.png'}" class="climg">` + ((nbp >= 0) ? ('+' + nbp) : nbp)
            }

            var ospa = oo.SPAdd ? oo.SPAdd : 0
            var nspa = nn.SPAdd ? nn.SPAdd : 0
            if (ospa != nspa) {
                this_contents += `<br><img src="${imgpre + 'images/AddProp/IconEnergyRecovery.png'}" class="climg">` + ((ospa >= 0) ? ('+' + ospa) : ospa) + ` @<color style="margin-left:5px;margin-right:5px">→</color># <img src="${imgpre + 'images/AddProp/IconEnergyRecovery.png'}" class="climg">` + ((nspa >= 0) ? ('+' + nspa) : nspa)
            }

            var ospn = oo.SPNeed ? oo.SPNeed : 0
            var nspn = nn.SPNeed ? nn.SPNeed : 0
            if (ospn != nspn) {
                this_contents += `<br><img src="${imgpre + 'images/AddProp/IconEnergyLimit.png'}" class="climg">` + ospn + ` @<color style="margin-left:5px;margin-right:5px">→</color># <img src="${imgpre + 'images/AddProp/IconEnergyLimit.png'}" class="climg">` + nspn
            }

            var ost = av_skill_stance(av_data, oo)
            var nst = av_skill_stance(av_data, nn)
            if (ost != nst) {
                this_contents += `<br><img src="${imgpre}images/Element/${av_data.Element}.png" class="climg_">` + ost + ` @<color style="margin-left:5px;margin-right:5px">→</color># <img src="${imgpre}images/Element/${av_data.Element}.png" class="climg_">` + nst
            }

            var odesc = av_skill_desc(oo)
            var ndesc = av_skill_desc(nn)
            if (odesc != ndesc) {
                this_contents += "<br>" + dif(odesc, ndesc, 20)
                var o_splitted = splitted(oo)
                var n_splitted = splitted(nn)
                for (const s of n_splitted) {
                    if (!o_splitted.includes(s)) {
                        this_contents += '<br>' + s.replaceAll("<color style='color:#f29e38;'>", "<color style='color:$00cc00;'>").replaceAll("<color style='color:#f29e38;'>", "<color style='color:$00cc00;'>")
                    }
                }
            }

            if (this_contents.length) {
                out.push('<b>@' + nn.Name + '# ' + nn.Type + '</b>' + this_contents)
            }
        }
        var o_t = _avatarskilltree[av_data._id][vo]
        var n_t = _avatarskilltree[av_data._id][vn]
        var o_add = av_skilltree_addprop(o_t.Add)
        var n_add = av_skilltree_addprop(n_t.Add)
        if (o_add != n_add) {
            out.push(dif(o_add, n_add, 16))
        }
        oo = o_t.Tree1.Desc
        nn = n_t.Tree1.Desc
        if (oo != nn) {
            out.push('<b>@' + n_t.Tree1.Name + '# T1' + '</b><br>' + dif(oo, nn, 16))
        }
        oo = o_t.Tree2.Desc
        nn = n_t.Tree2.Desc
        if (oo != nn) {
            out.push('<b>@' + n_t.Tree2.Name + '# T2' + '</b><br>' + dif(oo, nn, 16))
        }
        oo = o_t.Tree3.Desc
        nn = n_t.Tree3.Desc
        if (oo != nn) {
            out.push('<b>@' + n_t.Tree3.Name + '# T3' + '</b><br>' + dif(oo, nn, 16))
        }
        for (it in av_data.Ranks) {
            id = av_data.Ranks[it]
            oo = _avatarrank[id][vo].Desc
            nn = _avatarrank[id][vn].Desc
            if (oo != nn) {
                out.push('<b>@' + _avatarrank[id][vn].Name + '# E' + (parseInt(it) + 1) + '</b><br>' + dif(oo, nn, 16))
            }
        }
        return out
    }

    function av_skill_desc(S) {
        var recommendLV = 1
        if (S.MaxLevel == 15) recommendLV = 10
        if (S.MaxLevel == 9) recommendLV = 6
        var out = param(S.Desc, S.Params ? S.Params[recommendLV - 1] : [])
        var ind = out.indexOf("<br><br><color style='color:#f29e38;'><b>")
        if (ind == -1) ind = out.length - 1
        return out.substring(0, ind)
    }

    function splitted(S) {
        var recommendLV = 1
        if (S.MaxLevel == 15) recommendLV = 10
        if (S.MaxLevel == 9) recommendLV = 6
        var out = param(S.Desc, S.Params ? S.Params[recommendLV - 1] : [])
        return out.split('<br><br>').slice(1)
    }

    function av_skill_stance(avd, S) {
        if (S.Stance) {
            var stance_0 = S.Stance[0]
            var stance_1 = S.Stance[1]
            var stance_2 = S.Stance[2]
            if (!Number.isInteger(stance_0)) {
                stance_0 = (stance_0 * 3).toFixed(0) + "/3"
            }
            if (!Number.isInteger(stance_1)) {
                stance_1 = (stance_1 * 3).toFixed(0) + "/3"
            }
            if (!Number.isInteger(stance_2)) {
                stance_2 = (stance_2 * 3).toFixed(0) + "/3"
            }
            var stanceshow = '-' + (stance_0 ? ('| ' + txt.Avatar_StanceBreak_Specific[0][lang3] + "<color style='color:#" + elemcolor[avd.Element] + "'><b>" + stance_0 + '</b></color> ') : '') + (stance_1 ? ('| ' + txt.Avatar_StanceBreak_Specific[1][lang3] + "<color style='color:#" + elemcolor[avd.Element] + "'><b>" + stance_1 + '</b></color> ') : '') + (stance_2 ? ('| ' + txt.Avatar_StanceBreak_Specific[2][lang3] + "<color style='color:#" + elemcolor[avd.Element] + "'><b>" + stance_2 + '</b></color> ') : '')
        } else {
            var stanceshow = ''
        }
        return stanceshow.replace("-| ", "")
    }

    function av_skilltree_addprop(addprops) {
        var out = ""
        for (const [p, x] of Object.entries(addprops)) {
            if (p == 'SpeedDelta') {
                var xshow = '+' + x.toFixed(1) + '<color style="margin-right:5px;"></color>'
            } else {
                var xshow = '+' + (x * 100).toFixed(1) + '%' + '<color style="margin-right:5px;"></color>'
            }
            out += `<img src='${imgpre}images/AddProp/${_propiconname[p]}' class='climg' style='margin-left:0;margin-right:-5px'> ${xshow}`
        }
        return out
    }

    function d_weapon(wpn_data, vo, vn) {
        var o_s = _weaponskill[wpn_data._id][vo]
        var n_s = _weaponskill[wpn_data._id][vn]
        var o_d = "-"
        var n_d = "-"
        for (i in o_s.Desc) {
            o_d += '<br>' + o_s.Desc[i]
        }
        for (i in n_s.Desc) {
            n_d += '<br>' + n_s.Desc[i]
        }
        o_d = o_d.replace("-<br>", "")
        n_d = n_d.replace("-<br>", "")
        if (o_d != n_d) {
            return ['@<b>' + n_s.Name + '</b>#<br>' + dif(o_d, n_d, 16)]
        }
        return []
    }

    $('body').on('change', '.changelog select', function () {
        renderCL($('.changelog select').val())
    })

    $('body').on('click', '.zhankai', function () {
        $(this).siblings('.a_section_content').toggle()
    })

    function renderUp() {
        $('.up_data').empty().render({
            div: [
                {
                    div: [
                        {
                            p: txt.DEV[lang],
                            class: "-dev"
                        },                    
                    ],
                    class: 'a_section_content'
                },
            ],
            class: 'a_section'
        })
        _hidden.forEach(function (t, i) {
            if (t.Hidden) return
            $('.up_data').render({
                div: [
                    {
                        div: [
                            {
                                p: t.Name,
                                style: {
                                    color: t.Color ? ('#' + elemcolor[t.Color]) : '',
                                    'text-align': 'center'
                                },
                            },
                            {
                                p: t.Date + '<br><color style="font-size:1em;color:#f29e38;">' + ((lang == 'CH') ? '玉衡杯数据库 <b>' : 'HomDGCat Wiki <b>') + ((lang == 'CH') ? t.Ver.replaceAll('Live', '正式服') : t.Ver) + '</b></color>',
                                style: {
                                    'font-size': '0.7em',
                                    'font-weight': 'normal',
                                    width: '100%',
                                    'text-align': 'center',
                                    'margin-top': '5px',
                                },
                            },
                            {
                                p: {
                                    img: imgpre + 'images/GCG_UI/Monster.png',
                                    height: '1.2em'
                                },
                                when: t.Mon,
                                style: {
                                    'width': '100%',
                                    'text-align': 'center',
                                    'margin-top': '10px',
                                    'margin-bottom': '-10px'
                                }
                            },
                            {
                                div: {
                                    p: '+',
                                },
                                style: {
                                    'width': '100%',
                                    'display': 'flex',
                                    'justify-content': 'center',
                                    cursor: 'pointer',
                                    'margin-top': '-5px',
                                    'margin-bottom': '-5px',
                                    'font-size': '1.4em'
                                },
                                class: 'show_up',
                                a: {
                                    'data-id': '_' + i,
                                    'data-show': 'no'
                                }
                            }
                        ],
                        class: 'a_section_head head_withimg',
                        style: {
                            'justify-content': 'center',
                            'font-size': '1.5em'
                        }
                    },
                    {
                        div: [
                            {
                                p: function (k) {
                                    return "<color style='color:#f29e38'><b>" + k.data.Title + "</b></color><br>" + k.data.Desc.replaceAll("``", "<color style='color:#f29e38'>").replaceAll("`", "</color> ")
                                },
                                data: t.Notes,
                                style: {
                                    'margin': '15px 0'
                                }
                            }
                        ],
                        class: 'a_section_content s_' + i,
                        style: {
                            'display': 'none'
                        }
                    },
                ],
                class: 'a_section'
            })
        })
    }

    function renderHN() {
        $('.hn_data').empty()
        for (const [i, t] of Object.entries(_changelog2)) {
            if (_search_avatar[i] != undefined) {
                var tname = _avatar[_search_avatar[i]].Name
                var tcolor = _avatar[_search_avatar[i]].Element
                var ticon = _avatar[_search_avatar[i]].Path
            } else if (_search_weapon[i] != undefined) {
                var tname = _weapon[_search_weapon[i]].Name
                var tcolor = ''
                var ticon = _weapon[_search_weapon[i]].Path
            } else if (_search_relic[i] != undefined) {
                var tname = _relic[_search_relic[i]].Name
                var tcolor = ''
                var ticon = (parseInt(i) > 200) ? 'IconAvatarRelic' : 'IconRelicFoot'
            } else {
                continue
            }
            $('.hn_data').render({
                div: [
                    {
                        div: [
                            {
                                img: imgpre + `images/Paths/${ticon}.png`,
                                class: 'head_left_',
                            },
                            {
                                p: tname + `<span style='white-space:pre;'>${plus(t.length)}</span>`,
                                style: {
                                    color: tcolor ? ('#' + elemcolor[tcolor]) : '',
                                    'margin-left': '10px'
                                },
                                class: 'head_right hr_0',
                            }
                        ],
                        class: 'a_section_head head_withimg zhankai'
                    },
                    {
                        div: {
                            ul: {
                                li: function (k) {
                                    return k.data.replaceAll("``", "<color style='color:#f29e38'>").replaceAll("`", "</color> ")
                                },
                                data: t,
                                style: {
                                    'margin-top': '10px'
                                }
                            },
                        },
                        class: 'a_section_content',
                        style: {
                            display: 'none'
                        }
                    },
                ],
                class: 'a_section'
            })
        }
    }

    $('body').on('click', '.show_up', function () {
        var shows = $(this).attr('data-show')
        var jd = $(this).attr('data-id')
        if (shows == 'no') {
            $(this).attr('data-show', 'yes')
            $('.s' + jd).show()
        } else {
            $(this).attr('data-show', 'no')
            $('.s' + jd).hide()
        }
    })

    $('body').on('click', '.a_w_r schedule', function () {
        if ($(this).hasClass('active')) {
            return;
        }
        $(this).addClass('active').siblings('schedule').removeClass('active');
        if ($(this).hasClass('_a')) {
            a_w_r = 1
            listAvatar()
            $('.rar').show()
        } else if ($(this).hasClass('_w')) {
            a_w_r = 2
            listWeapon()
            $('.rar').show()
        } else if ($(this).hasClass('_r1')) {
            a_w_r = 3
            listRelic(1)
            $('.rar').hide()
        } else {
            a_w_r = 4
            listRelic(2)
            $('.rar').hide()
        }
    })

    $('body').on('click', '.rar schedule', function () {
        if ($(this).hasClass('active')) {
            return;
        }
        $(this).addClass('active').siblings('schedule').removeClass('active');
        cur_rarity = $(this).attr('data-id')
        if (cur_rarity == 3) {
            $('.rar-3').show()
            $('.rar-4').hide()
            $('.rar-5').hide()
            $('.rar-6').hide()
        } else if (cur_rarity == 4) {
            $('.rar-3').hide()
            $('.rar-4').show()
            $('.rar-5').hide()
            $('.rar-6').hide()
        } else if (cur_rarity == 5) {
            $('.rar-3').hide()
            $('.rar-4').hide()
            $('.rar-5').show()
            $('.rar-6').hide()
        } else {
            $('.rar-3').hide()
            $('.rar-4').hide()
            $('.rar-5').hide()
            $('.rar-6').show()
        }
    })

    function listAvatar() {
        $('.area').empty()
        _avatar.forEach(function (t, i) {
            var stats = t.Stats
            if (!stats) {
                stats = {
                    HP: 0,
                    ATK: 0,
                    DEF: 0,
                    SPD: 0,
                    Aggro: 0
                }
            }
            $('.area').render({
                template: {
                    div: [
                        {
                            p: t.Ver ? t.Ver : '???',
                            style: {
                                'font-weight': 'bold'
                            }
                        },
                        {
                            img: no_skillicon.includes(t._id) ? (imgpre + `images/avatarshopicon/999.png`) : (imgpre + `images/${t.Icon}.png`),
                            class: 'avatar-head',
                            event: {
                                error: function (d) {
                                    $(d.sender).remove()
                                }
                            },
                            a: {
                                loading: 'lazy'
                            }
                        },
                        {
                            p: t.Name,
                            style: {
                                'font-weight': 'bold'
                            },
                            class: 'avatar-name'
                        },
                        {
                            div: [
                                {
                                    img: imgpre + 'images/Element/' + t.Element + '.png',
                                    style: {
                                        width: '22%',
                                        'max-width': '35px',
                                        margin: '0px 5px',
                                    },
                                },
                                {
                                    img: imgpre + 'images/Paths/' + t.Path + '.png',
                                    style: {
                                        width: '22%',
                                        'max-width': '35px',
                                        margin: '0px 5px',
                                    },
                                    when: t.Path != undefined
                                },
                            ],
                            style: {
                                display: 'flex',
                                'justify-content': 'center',
                                'flex-wrap': 'wrap',
                                'margin-top': '10px',
                                'margin-bottom': '10px'
                            }
                        },
                        {
                            p: [
                                {
                                    span: [
                                        {
                                            img: imgpre + 'images/Misc/_HP.png',
                                            class: 'avatar-staticon'
                                        },
                                        stats.HP.toFixed(0)
                                    ],
                                    class: 'avatar-stat'
                                },
                                {
                                    span: [
                                        {
                                            img: imgpre + 'images/Misc/_ATK.png',
                                            class: 'avatar-staticon'
                                        },
                                        stats.ATK.toFixed(0)
                                    ],
                                    class: 'avatar-stat'
                                },
                                {
                                    span: [
                                        {
                                            img: imgpre + 'images/Misc/_DEF.png',
                                            class: 'avatar-staticon'
                                        },
                                        stats.DEF.toFixed(0)
                                    ],
                                    class: 'avatar-stat'
                                },
                                {
                                    span: [
                                        {
                                            img: imgpre + 'images/Misc/_SPD.png',
                                            class: 'avatar-staticon'
                                        },
                                        stats.SPD.toFixed(0)
                                    ],
                                    class: 'avatar-stat'
                                },
                                {
                                    span: [
                                        {
                                            img: imgpre + 'images/Misc/_ENERGY.png',
                                            class: 'avatar-staticon'
                                        },
                                        (t.SP ? t.SP : 0).toFixed(0)
                                    ],
                                    class: 'avatar-stat'
                                }
                            ],
                            when: t.Stats
                        },
                    ],
                    class: 'avatar-card hover-shadow rar-' + (t.Rarity ? t.Rarity : '6'),
                    style: {
                        display: (((t.Rarity ? t.Rarity : '6') == cur_rarity)) ? '' : 'none'
                    },
                    click: function (p) {
                        popAvatar(i)
                        $('container').scrollTop($('h3').height())
                    }
                }
            })
        })
    }

    function listWeapon() {
        $('.area').empty()
        _weapon.forEach(function (t, i) {
            var stats = t.Stats
            if (!stats) {
                stats = {
                    HP: 0,
                    ATK: 0,
                    DEF: 0
                }
            }
            $('.area').render({
                template: {
                    div: [
                        {
                            p: t.Name,
                            style: {
                                'font-weight': 'bold',
                                'margin-top': '12px'
                            },
                            class: 'avatar-name',
                        },
                        {
                            p: '★ ★ ★ ★ ★',
                            style: {
                                'font-weight': 'bold',
                                color: '#df903b'
                            },
                            class: 'avatar-name',
                            when: t.Rarity == 5
                        },
                        {
                            p: '★ ★ ★ ★',
                            style: {
                                'font-weight': 'bold',
                                color: '#ffacff'
                            },
                            class: 'avatar-name',
                            when: t.Rarity == 4
                        },
                        {
                            p: '★ ★ ★',
                            style: {
                                'font-weight': 'bold',
                                color: '#8addff'
                            },
                            class: 'avatar-name',
                            when: t.Rarity == 3
                        },
                        {
                            img: imgpre + `images/lightconemediumicon/${t.Pic}`,
                            class: 'weapon-head',
                            event: {
                                error: function (d) {
                                    $(d.sender).remove()
                                }
                            },
                            a: {
                                loading: 'lazy'
                            }
                        },
                        {
                            div: [
                                {
                                    img: imgpre + 'images/Paths/' + t.Path + '.png',
                                    style: {
                                        width: '30%',
                                        'max-width': '48px',
                                        margin: '0px',
                                    },
                                    when: t.Path != undefined
                                },
                            ],
                            style: {
                                display: 'flex',
                                'justify-content': 'center',
                                'flex-wrap': 'wrap',
                                'margin-top': '10px',
                                'margin-bottom': '10px'
                            }
                        },
                        {
                            p: [
                                {
                                    span: [
                                        {
                                            img: imgpre + 'images/Misc/_HP.png',
                                            class: 'avatar-staticon'
                                        },
                                        stats.HP.toFixed(0)
                                    ],
                                    class: 'avatar-stat'
                                },
                                {
                                    span: [
                                        {
                                            img: imgpre + 'images/Misc/_ATK.png',
                                            class: 'avatar-staticon'
                                        },
                                        stats.ATK.toFixed(0)
                                    ],
                                    class: 'avatar-stat'
                                },
                                {
                                    span: [
                                        {
                                            img: imgpre + 'images/Misc/_DEF.png',
                                            class: 'avatar-staticon'
                                        },
                                        stats.DEF.toFixed(0)
                                    ],
                                    class: 'avatar-stat'
                                },
                            ],
                            when: t.Stats
                        },
                    ],
                    class: 'avatar-card hover-shadow rar-' + (t.Rarity ? t.Rarity : '6'),
                    style: {
                        display: (((t.Rarity ? t.Rarity : '6') == cur_rarity)) ? '' : 'none'
                    },
                    click: function (p) {
                        popWeapon(i)
                        $('container').scrollTop($('h3').height())
                    }
                }
            })
        })
    }

    function listRelic(tp) {
        $('.area').empty()
        _relic.forEach(function (t, i) {
            if (t.Skills.length == tp) return
            $('.area').render({
                template: {
                    div: [
                        {
                            img: imgpre + 'images/itemfigures/' + t.Icon,
                            event: {
                                error: function (d) {
                                    $(d.sender).remove()
                                }
                            },
                            class: 'icon',
                            a: {
                                loading: 'lazy'
                            }
                        },
                        {
                            p: t.Name,
                            class: 'name'
                        },
                        {
                            p: `[[.]]`,
                            class: 'desc',
                            data: t.Skills
                        },
                    ],
                    class: 'curio hover-shadow',
                    click: function (p) {
                        popRelic(i)
                    }
                }
            })
        })
    }

    function popAvatar(ai) {
        unchanged = 1
        cur_level = 80
        cur_promote = 1
        cur_avatar_page = 2
        this_avatar = _avatar[ai]
        $('.content').hide()
        $('.content_2').empty().render({
            template: [
                {
                    section: {
                        p: txt.Back[lang]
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
                            p: txt.Back[lang]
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
                {
                    section: function (k) {
                        txt.Avatar_Head.forEach(function (t, i) {
                            if (!i) return
                            $(k.container).render({
                                schedule: t[lang3],
                                class: 'mon_head_option' + ((i != 1) ? '' : ' active'),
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
                                        renderAvatar(poptyp)
                                    }
                                },
                            })
                        })
                    },
                    class: 'mon_head delll',
                    style: {
                        'margin-bottom': '15px'
                    }
                },
                {
                    div: '',
                    class: 'mon_body',
                },
            ]
        })
        $('.content_2').show()
        window.location.hash = '_' + this_avatar._id
        $('h3 .lang').html(`<a class='translate_' href='?lang=CH${window.location.hash}'><b>中文</b></a> | <a class='translate_' href='?lang=EN${window.location.hash}'><b>English</b></a> | <a class='translate_' href='?lang=JP${window.location.hash}'><b>日本語</b></a> | <a class='translate_' href='?lang=KR${window.location.hash}'><b>한국인</b></a>`)
        renderAvatar(cur_avatar_page)
        if (!loaded.includes(this_avatar._id)) {
            let script_computer_a = document.createElement('script')
            script_computer_a.src = '/data/' + lang3 + '/Avatar/' + this_avatar._id + '.js'
            document.head.append(script_computer_a)
            script_computer_a.onload = function () {
                loaded.push(this_avatar._id)
                _avatarskill = {..._avatarskill, ..._avatarskill_}
                _avatarskilltree = {..._avatarskilltree, ..._avatarskilltree_}
                _avatarrank = {..._avatarrank, ..._avatarrank_}
                _story = {..._story, ..._story_}
                _voice = {..._voice, ..._voice_}
                _notes = {..._notes, ..._notes_}
                _adiff = {..._adiff, ..._adiff_}
            }
        }
    }

    function renderAvatar(i) {
        clearInterval(check_interval)
        $('.lt').hide()
        if (i > 2) {
            if (loaded.includes(this_avatar._id)) {
                renderAvatarAfter(i)
            } else {
                var cnt = 0
                check_interval = setInterval(function () {
                    cnt += 1
                    if (cnt >= 7) {
                        $('.lt').show()
                    }
                    if (loaded.includes(this_avatar._id)) {
                        $('.lt').hide()
                        clearInterval(check_interval)
                        renderAvatarAfter(i)
                    }
                }, 200)
            }
        } else {
            renderAvatarAfter(i)
        }
    }

    function renderAvatarAfter(i) {
        if (unchanged) {
            this_avatar_vers = getVerAvatar(this_avatar.V)
            this_avatar_cur_ver = this_avatar_vers[1]
        }
        cur_avatar_page = i
        var mats = this_avatar.Mat
        if (!mats) {
            mats = [112003, 112003, 112003, 112003]
        }
        var stats = this_avatar.Stats
        if (!stats) {
            stats = {
                HP: 0,
                ATK: 0,
                DEF: 0,
                SPD: 0,
                Aggro: 0
            }
        }
        var cv = this_avatar.CV
        if (!cv) {
            cv = [{}, {}, {}, {}]
        }
        $('.mon_body').empty()
        if (i == 2 || i == 10) {
            $('.mon_body').render([
                {
                    div: [
                        {
                            div: {
                                p: this_avatar.Name,
                                style: {
                                    'text-align': 'center',
                                    color: "#" + elemcolor[this_avatar.Element],
                                    'margin-top': '20px'
                                }
                            },
                            class: 'a_section_head'
                        },
                        {
                            div: [
                                {
                                    p: 'ID ' + this_avatar._id,
                                    style: {
                                        'text-align': 'center',
                                        'font-size': '0.8em',
                                        'font-weight': 'bold',
                                        'margin-top': '4px',
                                        'margin-bottom': '-4px'
                                    }
                                },
                                {
                                    p: '★ ★ ★ ★ ★',
                                    style: {
                                        width: '100%',
                                        'text-align': 'center',
                                        'font-size': '20px',
                                        margin: '0 auto',
                                    },
                                    when: this_avatar.Rarity == 5
                                },
                                {
                                    p: '★ ★ ★ ★',
                                    style: {
                                        width: '100%',
                                        'text-align': 'center',
                                        'font-size': '20px',
                                        margin: '0 auto',
                                    },
                                    when: this_avatar.Rarity == 4
                                },
                                {
                                    div: [],
                                    class: 'gacha',
                                },
                                {
                                    div: [
                                        {
                                            img: imgpre + 'images/Element/' + this_avatar.Element + '.png',
                                            style: {
                                                width: '13%',
                                                'max-width': '48px',
                                                margin: '0px 5px',
                                            },
                                        },
                                        {
                                            img: imgpre + 'images/Paths/' + this_avatar.Path + '.png',
                                            style: {
                                                width: '13%',
                                                'max-width': '48px',
                                                margin: '0px 5px',
                                            },
                                            when : this_avatar.Path != undefined
                                        },
                                    ],
                                    style: {
                                        display: 'flex',
                                        'justify-content': 'center',
                                        'flex-wrap': 'wrap',
                                        'margin-top': '0px',
                                        'margin-bottom': '10px'
                                    }
                                },
                                {
                                    div: {
                                        p: this_avatar.Camp ? _camp[this_avatar.Camp] : '',
                                        style: {
                                            'font-weight': 'bold',
                                            'text-align': 'center'
                                        },
                                        when: this_avatar.Camp
                                    }
                                },
                                {
                                    div: {
                                        p: this_avatar.Desc ? this_avatar.Desc : '',
                                        style: {
                                            'text-align': 'center'
                                        },
                                        when: Boolean(this_avatar.Desc)
                                    }
                                },
                            ],
                            class: 'a_section_content',
                            style: {
                                'overflow-x': 'hidden',
                                'margin-top': '-12px'
                            }
                        },
                    ],
                    class: 'a_section'
                },
                {
                    div: [
                        {
                            div: {
                                p: txt.Avatar_Stats[lang],
                            },
                            class: 'a_section_head',
                            style: {
                                'text-align': 'center',
                                'padding-top': '6px',
                                color: "#" + elemcolor[this_avatar.Element],
                            }
                        }
                    ],
                    class: 'a_section after_1',
                },
                {
                    div: [
                        {
                            div: {
                                p: txt.Avatar_Mats[lang],
                            },
                            class: 'a_section_head',
                            style: {
                                'text-align': 'center',
                                'padding-top': '6px',
                                color: "#" + elemcolor[this_avatar.Element],
                            }
                        }
                    ],
                    class: 'a_section after_2',
                    when: this_avatar.Mat
                },
                {
                    div: [
                        {
                            div: {
                                p: this_avatar.ISN ? this_avatar.ISN : ''
                            },
                            class: 'a_section_head',
                            style: {
                                'text-align': 'center',
                                'padding-top': '6px',
                                color: "#" + elemcolor[this_avatar.Element],
                            }
                        }
                    ],
                    class: 'a_section after_3',
                    when: this_avatar.ISN.length || this_avatar.ISD.length 
                },
                {
                    div: [
                        {
                            div: {
                                p: txt.Avatar_CV[lang],
                            },
                            class: 'a_section_head',
                            style: {
                                'text-align': 'center',
                                'padding-top': '6px',
                                color: "#" + elemcolor[this_avatar.Element],
                            }
                        }
                    ],
                    class: 'a_section after_4',
                    when: (i != 10)
                },
            ])
            var fu = setInterval(function () {
                if (loaded.includes(this_avatar._id)) {
                    $('.gacha').render({
                        img: no_skillicon.includes(this_avatar._id) ? (imgpre + 'images/avatardrawcard/999.png') : (imgpre + 'images/' + this_avatar.Pic),
                        event: {
                            error: function (d) {
                                $(d.sender).remove()
                            }
                        },
                        style: {
                            width: '100%'
                        }
                    })
                    $('.after_1').render({
                        div: [
                            {
                                div: [
                                    {
                                        img: imgpre + 'images/Misc/_HP.png'
                                    },
                                    {
                                        span: (window.innerWidth >= 800 ? props.HP[lang] : '') + ' <b>' + stats.HP.toFixed(1) + '</b> '
                                    }
                                ],
                                class: 'addprop'
                            },
                            {
                                div: [
                                    {
                                        img: imgpre + 'images/Misc/_ATK.png'
                                    },
                                    {
                                        span: (window.innerWidth >= 800 ? props.ATK[lang] : '') + ' <b>' + stats.ATK.toFixed(2) + '</b> '
                                    }
                                ],
                                class: 'addprop'
                            },
                            {
                                div: [
                                    {
                                        img: imgpre + 'images/Misc/_DEF.png'
                                    },
                                    {
                                        span: (window.innerWidth >= 800 ? props.DEF[lang] : '') + ' <b>' + stats.DEF.toFixed(2) + '</b> '
                                    }
                                ],
                                class: 'addprop'
                            },
                            {
                                div: [
                                    {
                                        img: imgpre + 'images/Misc/_SPD.png',
                                        class: 'special_2'
                                    },
                                    {
                                        span: (window.innerWidth >= 800 ? props.SPD[lang] : '') + ' <b>' + stats.SPD.toFixed(0) + '</b> '
                                    }
                                ],
                                class: 'addprop'
                            },
                            {
                                div: [
                                    {
                                        img: imgpre + 'images/Misc/IconMonsterTaunted.png',
                                        class: 'special'
                                    },
                                    {
                                        span: (window.innerWidth >= 800 ? txt.Avatar_Aggro[lang] : '') + ' <b>' + stats.Aggro.toFixed(0) + '</b> '
                                    }
                                ],
                                class: 'addprop'
                            }
                        ],
                        class: 'a_section_content mon_head',
                        style: {
                            'margin-bottom': '20px',
                            'margin-top': '-10px'
                        }
                    })
                    $('.after_2').render({
                        div: [
                            {
                                div: [
                                    {   
                                        img: imgpre + "images/" + _item[mats[0] - 2].Icon,
                                        a: {
                                            'data-id': mats[0] - 2
                                        }
                                    },
                                    {
                                        img: imgpre + "images/" + _item[mats[0] - 1].Icon,
                                        a: {
                                            'data-id': mats[0] - 1
                                        }
                                    },
                                    {
                                        img: imgpre + "images/" + _item[mats[0]].Icon,
                                        a: {
                                            'data-id': mats[0]
                                        }
                                    },
                                    {
                                        p: _item[mats[0]].Name,
                                        style: {
                                            'font-weight': 'bold'
                                        }
                                    },
                                    {
                                        p: (this_avatar.Rarity == 5) ? 'x56 / x71 / x73' : 'x40 / x55 / x54',
                                    }
                                ],
                                class: 'avatar_mat',
                            },
                            {
                                div: [
                                    {
                                        img: imgpre + "images/" + _item[mats[1]].Icon,
                                        a: {
                                            'data-id': mats[1]
                                        }
                                    },
                                    {
                                        p: _item[mats[1]].Name,
                                        style: {
                                            'font-weight': 'bold'
                                        }
                                    },
                                    {
                                        p: (this_avatar.Rarity == 5) ? 'x65' : 'x50',
                                    }
                                ],
                                class: 'avatar_mat',
                            },
                            {
                                div: [
                                    {
                                        img: imgpre + "images/" + _item[mats[2] - 2].Icon,
                                        a: {
                                            'data-id': mats[2] - 2
                                        }
                                    },
                                    {
                                        img: imgpre + "images/" + _item[mats[2] - 1].Icon,
                                        a: {
                                            'data-id': mats[2] - 1
                                        }
                                    },
                                    {
                                        img: imgpre + "images/" + _item[mats[2]].Icon,
                                        a: {
                                            'data-id': mats[2]
                                        }
                                    },
                                    {
                                        p: _item[mats[2]].Name,
                                        style: {
                                            'font-weight': 'bold'
                                        }
                                    },
                                    {
                                        p: (this_avatar.Rarity == 5) ? 'x18 / x69 / x139' : 'x12 / x54 / x105',
                                    }
                                ],
                                class: 'avatar_mat',
                            },
                            {
                                div: [
                                    {
                                        img: imgpre + "images/" + _item[mats[3]].Icon,
                                        a: {
                                            'data-id': mats[3]
                                        }
                                    },
                                    {
                                        p: _item[mats[3]].Name,
                                        style: {
                                            'font-weight': 'bold'
                                        }
                                    },
                                    {
                                        p: (this_avatar.Rarity == 5) ? 'x12' : 'x12',
                                    }
                                ],
                                class: 'avatar_mat',
                            },
                        ],
                        class: 'a_section_content',
                        style: {
                            'overflow-x': 'hidden',
                            display: 'flex',
                            'justify-content': 'space-evenly',
                            'flex-wrap': 'wrap',
                        }
                    })
                    $('.after_3').render({
                        div: {
                            p: this_avatar.ISD ? this_avatar.ISD : ''
                        },
                        class: 'a_section_content',
                    })
                    $('.after_4').render({
                        div: [
                            {
                                div: [
                                    {
                                        p: 'CN',
                                        style: {
                                            'font-size': '13px',
                                            color: '#eeeeee'
                                        }
                                    },
                                    {
                                        p: cv[0],
                                        style: {
                                            'font-weight': 'bold'
                                        }
                                    }
                                ],
                                style: {
                                    margin: '10px'
                                }
                            },
                            {
                                div: [
                                    {
                                        p: 'EN',
                                        style: {
                                            'font-size': '13px',
                                            color: '#eeeeee'
                                        }
                                    },
                                    {
                                        p: cv[1],
                                        style: {
                                            'font-weight': 'bold'
                                        }
                                    }
                                ],
                                style: {
                                    margin: '10px'
                                }
                            },
                            {
                                div: [
                                    {
                                        p: 'JP',
                                        style: {
                                            'font-size': '13px',
                                            color: '#eeeeee'
                                        }
                                    },
                                    {
                                        p: cv[2],
                                        style: {
                                            'font-weight': 'bold'
                                        }
                                    }
                                ],
                                style: {
                                    margin: '10px'
                                }
                            },
                            {
                                div: [
                                    {
                                        p: 'KR',
                                        style: {
                                            'font-size': '13px',
                                            color: '#eeeeee'
                                        }
                                    },
                                    {
                                        p: cv[3],
                                        style: {
                                            'font-weight': 'bold'
                                        }
                                    }
                                ],
                                style: {
                                    margin: '10px'
                                }
                            }
                        ],
                        class: 'a_section_content mon_head',
                        style: {
                            'padding-bottom': '10px',
                            'text-align': 'center'
                        },
                        when: this_avatar.CV
                    })
                    clearInterval(fu)
                }
            }, 200)
        }
        if (i > 2) {
            $('.mon_body').render([
                {
                    div: {
                        div: [
                            {
                                p: this_avatar.Name,
                                style: {
                                    'text-align': 'center',
                                    margin: '0px auto 15px',
                                    width: '100%',
                                    color: "#" + elemcolor[this_avatar.Element],
                                    'font-weight': 'bold'
                                }
                            },
                            {
                                span: {
                                    select: '',
                                    options: this_avatar_vers[0]
                                },
                                class: 'stat_ver_choose'
                            }
                        ],
                        class: 'a_section_head stat_ver_choose_wrap'
                    },
                    class: 'a_section',
                },
            ])
        }
        if (i == 3 || i == 10) {
            var skill_id = (this_avatar._id > 8000) ? ((this_avatar._id % 2 == 1) ? this_avatar._id : this_avatar._id - 1) : this_avatar._id
            this_avatar.Skills.forEach(function (s, i) {
                var S = _avatarskill[s][this_avatar_cur_ver]
                var recommendLV = 1
                if (S.MaxLevel == 15) recommendLV = 10
                if (S.MaxLevel == 9) recommendLV = 6
                if (S.Stance) {
                    var stance_0 = S.Stance[0].toString()
                    var stance_1 = S.Stance[1].toString()
                    var stance_2 = S.Stance[2].toString()
                    if (stance_0 == '0.33333') stance_0 = '⅓'
                    if (stance_0 == '0.66667') stance_0 = '⅔'
                    if (stance_1 == '0.33333') stance_1 = '⅓'
                    if (stance_1 == '0.66667') stance_1 = '⅔'
                    if (stance_2 == '0.33333') stance_2 = '⅓'
                    if (stance_2 == '0.66667') stance_2 = '⅔'
                    var stanceshow = `<img class='elem_' src='${imgpre}images/Element/${this_avatar.Element}.png'>-` + ((stance_0 != '0') ? ('| ' + txt.Avatar_StanceBreak_Specific[0][lang3] + "<color style='color:#" + elemcolor[this_avatar.Element] + "'><b>" + stance_0 + '</b></color> ') : '') + ((stance_1 != '0') ? ('| ' + txt.Avatar_StanceBreak_Specific[1][lang3] + "<color style='color:#" + elemcolor[this_avatar.Element] + "'><b>" + stance_1 + '</b></color> ') : '') + ((stance_2 != 0) ? ('| ' + txt.Avatar_StanceBreak_Specific[2][lang3] + "<color style='color:#" + elemcolor[this_avatar.Element] + "'><b>" + stance_2 + '</b></color> ') : '')
                } else {
                    var stanceshow = ''
                }
                $('.mon_body').render({
                    div: [
                        {
                            div: [
                                {
                                    img: imgpre + 'images/skillicons/' + skill_id + '/' + S.Icon + '.png',
                                    class: 'head_left',
                                    when: (S.Icon != undefined) && !no_skillicon.includes(this_avatar._id),
                                    event: {
                                        error: function (d) {
                                            $(d.sender).siblings('p').removeClass('head_right').removeClass('hr_1')
                                            $(d.sender).remove()
                                        }
                                    }
                                },
                                {
                                    p: S.Name,
                                    class: ((S.Icon != undefined) && !no_skillicon.includes(this_avatar._id)) ? 'head_right hr_1' : '',
                                    style: {
                                        color: "#" + elemcolor[this_avatar.Element]
                                    }
                                },
                            ],
                            class: 'a_section_head head_withimg'
                        },
                        {
                            div: [
                                {
                                    p: [
                                        {
                                            span: S.Type ? S.Type : '',
                                            class: 'sbp',
                                            style: {
                                                'font-weight': 'bold',
                                                //color: "#f29e38"
                                            },
                                            when: Boolean(S.Type),
                                        },
                                        /*{
                                            span: S.Tag ? S.Tag : '',
                                            class: 'sbp',
                                            style: {
                                                'font-weight': 'bold',
                                                //color: "#f29e38"
                                            },
                                            when: Boolean(S.Tag)
                                        },*/
                                        {
                                            span: [
                                                {
                                                    img: imgpre + 'images/Misc/PointBPFull.png'
                                                },
                                                {
                                                    span: (S.BP > 0) ? ('+' + S.BP) : (S.BP ? S.BP.toString() : '')
                                                }
                                            ],
                                            class: 'sbp',
                                            when: S.BP,
                                        },
                                        {
                                            span: [
                                                {
                                                    img: imgpre + 'images/AddProp/IconEnergyLimit.png'
                                                },
                                                {
                                                    span: S.SPNeed ? S.SPNeed.toFixed(0) : ''
                                                }
                                            ],
                                            class: 'sbp',
                                            when: S.SPNeed
                                        },
                                        {
                                            span: [
                                                {
                                                    img: imgpre + 'images/AddProp/IconEnergyRecovery.png'
                                                },
                                                {
                                                    span: (S.SPAdd > 0) ? ('+' + S.SPAdd) : (S.SPAdd ? S.SPAdd.toString() : '')
                                                }
                                            ],
                                            class: 'sbp',
                                            when: S.SPAdd
                                        },
                                        {
                                            span: [
                                                {
                                                    img: imgpre + 'images/AddProp/IconEnergyRecovery.png',
                                                    style: {
                                                        opacity: '0'
                                                    }
                                                }
                                            ],
                                            class: 'sbp',
                                            when: (!S.SPAdd) && (!S.SPNeed) && (!S.BP)
                                        },
                                    ],
                                    style: {
                                        'margin-bottom': '12px',
                                        'margin-top': '-10px'
                                    },
                                    when: (S.Type != "") && !S.Type.includes("dev")
                                },
                                {
                                    p: param(S.Desc, S.Params ? S.Params[recommendLV - 1] : []).replaceAll('<br><br>', '<p style="height:0.7em;width:100%;"> </p>'),
                                    class: 'sd sd-' + s
                                },
                                {
                                    p: stanceshow.replaceAll("-|", " "),
                                    when: S.Stance && (S.Stance[0] + S.Stance[1] + S.Stance[2]),
                                    style: {
                                        'margin-top': '10px'
                                    }
                                },
                                {
                                    div: [
                                        {
                                            span: 'Lv' + recommendLV,
                                            style: {
                                                'margin-right': '8px',
                                                'font-weight': 'bold'
                                            },
                                            class: 'ld-' + s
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
                                            a: {
                                                'data-id': s,
                                                'data-max': S.MaxLevel
                                            }
                                        },
                                        {
                                            span: {
                                                span: '▼',
                                                style: {
                                                    'font-size': '16px',
                                                    'line-height': '24px'
                                                }
                                            },
                                            class: 'down',
                                            a: {
                                                'data-id': s,
                                            }
                                        },
                                    ],
                                    class: 'control',
                                    when: S.MaxLevel > 1
                                },
                            ],
                            class: 'a_section_content',
                            a: {
                                'data-id': s,
                                'data-lv': recommendLV
                            }
                        }
                    ],
                    class: 'a_section'
                })
            })
        }
        if (i == 4 || i == 3 || i == 10) {
            var skill_id = (this_avatar._id > 8000) ? ((this_avatar._id % 2 == 1) ? this_avatar._id : this_avatar._id - 1) : this_avatar._id
            ST = _avatarskilltree[this_avatar._id][this_avatar_cur_ver]
            $('.mon_body').render([
                {
                    div: [
                        {
                            div: [
                                {
                                    img: imgpre + 'images/Misc/_ADD.png',
                                    class: 'head_left'
                                },
                                {
                                    p: txt.AddProp[lang],
                                    class: 'head_right hr_1',
                                    style: {
                                        color: "#" + elemcolor[this_avatar.Element]
                                    }
                                },
                            ],
                            class: 'a_section_head head_withimg'
                        },
                        {
                            div: {
                                div: [
                                    {
                                        img: function (k) {
                                            return imgpre + 'images/AddProp/' + _propiconname[k.data]
                                        },
                                    },
                                    {
                                        span: function (k) {
                                            if (k.data == 'SpeedDelta') return ' +<b>' + ST.Add[k.data].toFixed(1) + '</b> ' + _propname[k.data]
                                            return ' +<b>' + (ST.Add[k.data] * 100).toFixed(1) + '%</b> ' + _propname[k.data]
                                        },
                                    }
                                ],
                                data: ST.Add ? Object.keys(ST.Add) : [],
                                class: 'addprop'
                            },
                            class: 'a_section_content mon_head',
                            style: {
                                'margin-bottom': '20px',
                                'margin-top': '-10px'
                            }
                        }
                    ],
                    class: 'a_section',
                    when: ST.Add
                },
                {
                    div: [
                        {
                            div: [
                                {
                                    img: imgpre + 'images/skillicons/' + skill_id + '/' + ST.Tree1.Icon + '.png',
                                    class: 'head_left',
                                    when: (ST.Tree1.Icon != undefined) && !no_skillicon.includes(this_avatar._id),
                                    event: {
                                        error: function (d) {
                                            $(d.sender).siblings('p').removeClass('head_right').removeClass('hr_1')
                                            $(d.sender).remove()
                                        }
                                    }
                                },
                                {
                                    p: ST.Tree1.Name,
                                    class: ((ST.Tree1.Icon != undefined) && !no_skillicon.includes(this_avatar._id)) ? 'head_right hr_1' : '',
                                    style: {
                                        color: "#" + elemcolor[this_avatar.Element]
                                    }
                                },
                            ],
                            class: 'a_section_head head_withimg'
                        },
                        {
                            div: {
                                p: ST.Tree1.Desc,
                            },
                            class: 'a_section_content'
                        }
                    ],
                    class: 'a_section',
                },
                {
                    div: [
                        {
                            div: [
                                {
                                    img: imgpre + 'images/skillicons/' + skill_id + '/' + ST.Tree2.Icon + '.png',
                                    class: 'head_left',
                                    when: (ST.Tree2.Icon != undefined) && !no_skillicon.includes(this_avatar._id),
                                    event: {
                                        error: function (d) {
                                            $(d.sender).siblings('p').removeClass('head_right').removeClass('hr_1')
                                            $(d.sender).remove()
                                        }
                                    }
                                },
                                {
                                    p: ST.Tree2.Name,
                                    class: ((ST.Tree2.Icon != undefined) && !no_skillicon.includes(this_avatar._id)) ? 'head_right hr_1' : '',
                                    style: {
                                        color: "#" + elemcolor[this_avatar.Element]
                                    }
                                },
                            ],
                            class: 'a_section_head head_withimg'
                        },
                        {
                            div: {
                                p: ST.Tree2.Desc,
                            },
                            class: 'a_section_content'
                        }
                    ],
                    class: 'a_section',
                },
                {
                    div: [
                        {
                            div: [
                                {
                                    img: imgpre + 'images/skillicons/' + skill_id + '/' + ST.Tree3.Icon + '.png',
                                    class: 'head_left',
                                    when: (ST.Tree3.Icon != undefined) && !no_skillicon.includes(this_avatar._id),
                                    event: {
                                        error: function (d) {
                                            $(d.sender).siblings('p').removeClass('head_right').removeClass('hr_1')
                                            $(d.sender).remove()
                                        }
                                    }
                                },
                                {
                                    p: ST.Tree3.Name,
                                    class: ((ST.Tree3.Icon != undefined) && !no_skillicon.includes(this_avatar._id)) ? 'head_right hr_1' : '',
                                    style: {
                                        color: "#" + elemcolor[this_avatar.Element]
                                    }
                                },
                            ],
                            class: 'a_section_head head_withimg'
                        },
                        {
                            div: {
                                p: ST.Tree3.Desc,
                            },
                            class: 'a_section_content'
                        }
                    ],
                    class: 'a_section',
                }
            ])
        }
        if (i == 5 || i == 3 || i == 10) {
            this_avatar.Ranks.forEach(function (s, i) {
                var S = _avatarrank[s]
                var skill_id = (this_avatar._id > 8000) ? ((this_avatar._id % 2 == 1) ? this_avatar._id : this_avatar._id - 1) : this_avatar._id
                $('.mon_body').render({
                    div: [
                        {
                            div: {
                                img: imgpre + 'images/rank/_dependencies/textures/' + this_avatar._id + '/' + this_avatar._id + '_Rank_' + (i + 1) + '.png',
                                style: {
                                    width: '100%'
                                },
                                event: {
                                    error: function (d) {
                                        $(d.sender).remove()
                                    }
                                }
                            },
                            class: 'rank_up',
                            when: (this_avatar.Rarity != undefined) && !no_skillicon.includes(this_avatar._id)
                        },
                        {
                            div: [
                                {
                                    div: [
                                        {
                                            img: imgpre + 'images/skillicons/' + skill_id + '/' + S[this_avatar_cur_ver].Icon + '.png',
                                            class: 'head_left',
                                            when: (S[this_avatar_cur_ver].Icon != undefined) && !no_skillicon.includes(this_avatar._id),
                                            event: {
                                                error: function (d) {
                                                    $(d.sender).siblings('p').removeClass('head_right').removeClass('hr_1')
                                                    $(d.sender).remove()
                                                }
                                            }
                                        },
                                        {
                                            p: S[this_avatar_cur_ver].Rank + ' ' + S[this_avatar_cur_ver].Name,
                                            class: ((S[this_avatar_cur_ver].Icon != undefined) && !no_skillicon.includes(this_avatar._id)) ? 'head_right hr_1' : '',
                                            style: {
                                                color: "#" + elemcolor[this_avatar.Element]
                                            }
                                        },
                                    ],
                                    class: 'a_section_head head_withimg'
                                },
                                {
                                    div: {
                                        p: S[this_avatar_cur_ver].Desc,
                                    },
                                    class: 'a_section_content'
                                }
                            ],
                            class: 'rank_down',
                            style: {
                                width: ((this_avatar.Rarity != undefined) && !no_skillicon.includes(this_avatar._id)) ? '' : '100%'
                            }
                        }
                    ],
                    class: 'a_section',
                    style: {
                        display: 'flex',
                        'flex-wrap': 'wrap',
                        'justify-content': 'center'
                    }
                })
            })
        }
        if (i == 7) {
            $('.mon_body').render({
                div: [
                    {
                        div: {
                            p: txt.Avatar_Story[lang] + `[[_id]]`
                        },
                        class: 'a_section_head',
                        style: {
                            color: "#" + elemcolor[this_avatar.Element]
                        }
                    },
                    {
                        div: {
                            p: `[[Story]]`
                        },
                        class: 'a_section_content'
                    }
                ],
                class: 'a_section',
                data: _story[this_avatar._id]
            })
        }
        if (i == 8) {
            $('.mon_body').render({
                div: [
                    {
                        div: {
                            p: `[[Title]]`
                        },
                        class: 'a_section_head',
                        style: {
                            color: "#" + elemcolor[this_avatar.Element]
                        }
                    },
                    {
                        div: {
                            p: `[[Voice]]`
                        },
                        class: 'a_section_content'
                    }
                ],
                class: 'a_section_small',
                data: _voice[this_avatar._id]
            })
        }
        if (i == 6) {
            var vn = this_avatar_cur_ver
            var vo = ''
            var vo_index = this_avatar.V.indexOf(vn) - 1
            if (vo_index < 0) {
                $('.mon_body').render({
                    div: [
                        {
                            div: {
                                p: txt.Avatar_Head[5][lang3]
                            },
                            class: 'a_section_head',
                            style: {
                                color: "#" + elemcolor[this_avatar.Element]
                            }
                        },
                        {
                            div: {
                                p: ' ',
                                style: {
                                    'margin-top': '20px'
                                }
                            },
                            class: 'a_section_content'
                        }
                    ],
                    class: 'a_section',
                })
            } else {
                vo = this_avatar.V[vo_index]
                var shows_1 = _adiff[this_avatar._id] ? _adiff[this_avatar._id][vn] : []
                if (!shows_1) shows_1 = []
                $('.mon_body').render({
                    div: [
                        {
                            div: {
                                p: txt.Avatar_Head[5][lang3]
                            },
                            class: 'a_section_head',
                            style: {
                                color: "#" + elemcolor[this_avatar.Element]
                            }
                        },
                        {
                            div: {
                                p: function (k) {
                                    return k.data.replaceAll("#", "</color> ").replaceAll("@", "<color style='color:#f29e38'>").replaceAll("``", "<color style='color:#f29e38'><b>").replaceAll("`", "</b></color><br>").replaceAll("$", "#")
                                },
                                data: [`<b>${vo} @→# ${vn}<b>`].concat(shows_1, d_avatar(this_avatar, vo, vn)),
                                style: {
                                    'margin-top': '20px'
                                }
                            },
                            class: 'a_section_content'
                        }
                    ],
                    class: 'a_section',
                })
            }
            
        }
        if (i == 9) {
            $('.mon_body').render({
                div: [
                    {
                        div: {
                            p: txt.Avatar_Head[8][lang3]
                        },
                        class: 'a_section_head',
                        style: {
                            color: "#" + elemcolor[this_avatar.Element]
                        }
                    },
                    {
                        div: {
                            p: function (u) {
                                return u.data.replaceAll("``", "<color style='color:#f29e38'>").replaceAll("`", "</color> ")
                            },
                            data: _notes[this_avatar._id] ? _notes[this_avatar._id] : _changelog2[this_avatar._id],
                            style: {
                                'margin-top': '15px'
                            }
                        },
                        class: 'a_section_content'
                    }
                ],
                class: 'a_section',
            })
        }
        $('.stat_ver_choose select').val(this_avatar_cur_ver)
    }

    $('body').on('dblclick', ".special", function () {
        renderAvatar(10)
        $('.delll').hide()
        $('container').scrollTop(0)
    })
    $('body').on('dblclick', ".special_2", returnMain)

    $('body').on('click', '.avatar_mat img', function () {
        window.open('/sr/item/' + $(this).attr('data-id') + '?lang=' + lang3)
    })

    $('body').on('click', '.up', function () {
        var sid = $(this).attr('data-id')
        var lv = parseInt($(".ld-" + sid)[0].innerHTML.replace("Lv", ""))
        var max = parseInt($(this).attr('data-max'))
        if (lv == max) return
        lv += 1
        $(".ld-" + sid).html("Lv" + lv)
        var S = _avatarskill[sid][this_avatar_cur_ver]
        $('.sd-' + sid).html(param(S.Desc, S.Params ? S.Params[lv - 1] : []))
    })

    $('body').on('click', '.down', function () {
        var sid = $(this).attr('data-id')
        var lv = parseInt($(".ld-" + sid)[0].innerHTML.replace("Lv", ""))
        if (lv == 1) return
        lv -= 1
        $(".ld-" + sid).html("Lv" + lv)
        var S = _avatarskill[sid][this_avatar_cur_ver]
        $('.sd-' + sid).html(param(S.Desc, S.Params ? S.Params[lv - 1] : []))
    })

    function popWeapon(ai) {
        this_weapon = _weapon[ai]
        var mats = this_weapon.Mat
        if (!mats) {
            mats = [112003, 112003]
        }
        var stats = this_weapon.Stats
        if (!stats) {
            stats = {
                HP: 0,
                ATK: 0,
                DEF: 0
            }
        }
        $('.content').hide()
        $('.content_2').empty().render({
            template: [
                {
                    section: {
                        p: txt.Back[lang]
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
                            p: txt.Back[lang]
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
                {
                    div: [
                        {
                            div: {
                                div: [
                                    {
                                        div: '',
                                        class: 'weapon_left'
                                    },
                                    {
                                        div: [
                                            {
                                                div: [
                                                    {
                                                        p: this_weapon.Name,
                                                        style: {
                                                            'font-weight': 'bold',
                                                            'text-align': 'center'
                                                        },
                                                        class: 'weapon_title'
                                                    },
                                                    {
                                                        p: {
                                                            img: imgpre + 'images/Paths/' + this_weapon.Path + '.png',
                                                            style: {
                                                                width: '13%',
                                                                'max-width': '48px',
                                                                margin: '9px auto',
                                                            },
                                                            when: this_weapon.Path != undefined
                                                        },
                                                        style: {
                                                            'text-align': 'center'
                                                        },
                                                    },
                                                    {
                                                        p: '',
                                                        class: 'weapon_story t_desc',
                                                        when: (window.innerWidth >= 800)
                                                    }
                                                ]
                                            },
                                            {
                                                div: [
                                                    {
                                                        div: [
                                                            {
                                                                img: imgpre + 'images/Misc/_HP.png'
                                                            },
                                                            {
                                                                span: ' <b>' + stats.HP.toFixed(1) + '</b> '
                                                            }
                                                        ],
                                                        class: 'addprop_'
                                                    },
                                                    {
                                                        div: [
                                                            {
                                                                img: imgpre + 'images/Misc/_ATK.png'
                                                            },
                                                            {
                                                                span: ' <b>' + stats.ATK.toFixed(2) + '</b> '
                                                            }
                                                        ],
                                                        class: 'addprop_'
                                                    },
                                                    {
                                                        div: [
                                                            {
                                                                img: imgpre + 'images/Misc/_DEF.png'
                                                            },
                                                            {
                                                                span: ' <b>' + stats.DEF.toFixed(2) + '</b> '
                                                            }
                                                        ],
                                                        class: 'addprop_'
                                                    },
                                                ],
                                                class: 'mon_head',
                                                style: (window.innerWidth < 800) ? { 'margin-top': '-30px' } : {}
                                            },
                                        ],
                                        class: 'weapon_right'
                                    }
                                ],
                                class: 'a_section_content mon_head'
                            },
                            class: 'a_section'
                        },
                        {
                            div: [],
                            class: 'a_section t_skill'
                        },
                        {
                            div: [
                                {
                                    div: [
                                        {
                                            div: [
                                                {
                                                    img: imgpre + "images/" + (_item[mats[0] - 2] ? _item[mats[0] - 2].Icon : 'itemicon/Icon_Testmaterial01.png'),
                                                    a: {
                                                        'data-id': mats[0] - 2
                                                    }
                                                },
                                                {
                                                    img: imgpre + "images/" + (_item[mats[0] - 1] ? _item[mats[0] - 1].Icon : 'itemicon/Icon_Testmaterial01.png'),
                                                    a: {
                                                        'data-id': mats[0] - 1
                                                    }
                                                },
                                                {
                                                    img: imgpre + "images/" +(_item[mats[0] - 1] ? _item[mats[0]].Icon : 'itemicon/Icon_Testmaterial01.png'),
                                                    a: {
                                                        'data-id': mats[0]
                                                    }
                                                },
                                                {
                                                    p: _item[mats[0] - 1] ? _item[mats[0]].Name : '???',
                                                    style: {
                                                        'font-weight': 'bold'
                                                    }
                                                },
                                                {
                                                    p: (this_weapon.Rarity == 5) ? 'x20 / x20 / x14' : ((this_weapon.Rarity == 4) ? 'x15 / x15 / x12' : 'x12 / x10 / x8'),
                                                }
                                            ],
                                            class: 'avatar_mat',
                                        },
                                        {
                                            div: [
                                                {
                                                    img: imgpre + "images/" + _item[mats[1] - 2].Icon,
                                                    a: {
                                                        'data-id': mats[1] - 2
                                                    }
                                                },
                                                {
                                                    img: imgpre + "images/" + _item[mats[1] - 1].Icon,
                                                    a: {
                                                        'data-id': mats[1] - 1
                                                    }
                                                },
                                                {
                                                    img: imgpre + "images/" + _item[mats[1]].Icon,
                                                    a: {
                                                        'data-id': mats[1]
                                                    }
                                                },
                                                {
                                                    p: _item[mats[1]].Name,
                                                    style: {
                                                        'font-weight': 'bold'
                                                    }
                                                },
                                                {
                                                    p: (this_weapon.Rarity == 5) ? 'x4 / x12 / x15' : ((this_weapon.Rarity == 4) ? 'x3 / x9 / x12' : 'x2 / x6 / x9'),
                                                }
                                            ],
                                            class: 'avatar_mat',
                                        },
                                    ],
                                    class: 'a_section_content',
                                    style: {
                                        'overflow-x': 'hidden',
                                        display: 'flex',
                                        'justify-content': 'space-evenly',
                                        'flex-wrap': 'wrap',
                                    }
                                },
                            ],
                            class: 'a_section',
                            when: this_weapon.Mat,
                            style: {
                                'padding-top': '6px'
                            }
                        },
                        {
                            div: {
                                div: {
                                    p: '',
                                    class: 'weapon_story t_desc'
                                },
                                class: 'a_section_content'
                            },
                            class: 'a_section',
                            when: (window.innerWidth < 800)
                        },
                    ],
                    class: 'mon_body'
                },
            ]
        })
        $('.content_2').show()
        window.location.hash = '_' + this_weapon._id
        $('h3 .lang').html(`<a class='translate_' href='?lang=CH${window.location.hash}'><b>中文</b></a> | <a class='translate_' href='?lang=EN${window.location.hash}'><b>English</b></a> | <a class='translate_' href='?lang=JP${window.location.hash}'><b>日本語</b></a> | <a class='translate_' href='?lang=KR${window.location.hash}'><b>한국인</b></a>`)
        if (!loaded.includes(this_weapon._id)) {
            let script_computer_a = document.createElement('script')
            script_computer_a.src = '/data/' + lang3 + '/Weapon/' + this_weapon._id + '.js'
            document.head.append(script_computer_a)
            script_computer_a.onload = function () {
                loaded.push(this_weapon._id)
                _weapondesc = {..._weapondesc, ..._weapondesc_}
                _weaponskill = {..._weaponskill, ..._weaponskill_}
                decorateWeapon()
            }
        } else {
            decorateWeapon()
        }

    }

    function decorateWeapon() {
        this_weapon_vers = getVer(_weaponskill[this_weapon.Skill])
        this_weapon_cur_ver = this_weapon_vers[1]
        $('.t_desc').html(_weapondesc[this_weapon._id])
        $('.t_skill').render([
            {
                div: [
                    {
                        span: _weaponskill[this_weapon.Skill][this_weapon_cur_ver].Name,
                        style: {
                            'margin': '0'
                        },
                        class: 'weapon_skill_name'
                    },
                    {
                        span: {
                            select: '',
                            options: this_weapon_vers[0]
                        },
                        class: 'stat_ver_choose_w'
                    }
                ],
                class: 'a_section_head'
            },
            {
                div: {
                    p: function (j) {
                        return j.data.replaceAll("<color style='color:#f29e38;'>", "<color style='color:#f29e38;'><b>").replaceAll("</color>", "</b></color>")
                    },
                    data: _weaponskill[this_weapon.Skill][this_weapon_cur_ver].Desc
                },
                class: 'a_section_content weapon_skill'
            },
        ])
        $('.weapon_left').render({
            img: imgpre + 'images/lightconemaxfigures/' + this_weapon.Pic,
            event: {
                error: function (d) {
                    $(d.sender).remove()
                }
            }
        })
        $('.stat_ver_choose_w select').val(this_weapon_cur_ver)
    }

    function popRelic(ai) {
        this_relic = _relic[ai]
        if (!loaded.includes(this_relic._id)) {
            let script_computer_a = document.createElement('script')
            script_computer_a.src = '/data/' + lang3 + '/Relic/' + this_relic._id + '.js'
            document.head.append(script_computer_a)
            script_computer_a.onload = function () {
                loaded.push(this_relic._id)
                _relicitem = {..._relicitem, ..._relicitem_}
                decorateRelic()
            }
        } else {
            decorateRelic()
        }
    }

    function decorateRelic() {
        poplayer({
            header: this_relic.Name + txt.Affix[lang],
            template: {
                div: [],
                class: 'mon_body'
            }
        })
        _relicitem[this_relic._id].forEach(function (t, i) {
            $('.mon_body').render({
                template: {
                    div: {
                        div: [
                            {
                                img: imgpre + 'images/relicfigures/' + t.Icon,
                                event: {
                                    error: function (d) {
                                        $(d.sender).remove()
                                    }
                                },
                                class: 'icon',
                                a: {
                                    loading: 'lazy'
                                }
                            },
                            {
                                p: t.Name,
                                class: 'name',
                                style: {
                                    'font-size': '1.2em'
                                }
                            },
                            {
                                p: t.Desc,
                                class: 'desc',
                                style: {
                                    'text-align': 'center'
                                }
                            },
                            {
                                hr: '',
                                style: {
                                    'border-color': '#bbbbbb',
                                    margin: '25px auto 20px'
                                }
                            },
                            {
                                p: t.Story,
                                class: 'desc'
                            }
                        ],
                        class: 'a_section_content'
                    },
                    class: 'a_section',
                }
            })
        })
    }

    function getVer(dic) {
        var di = Object.keys(dic)
        return getVerAvatar(di)
    }

    function getVerAvatar(di) {
        var out = {}
        di.forEach(function (k) {
            if (k == "Pre" || k == "Live") {
                out[txt.Live_Name[lang3]] = k
            } else {
                out[k] = k
            }
        })
        return [out, di[di.length - 1]]
    }

    function param(text, params) {
        var PP = text.replaceAll("#1[f]", params[0]).replaceAll("#2[f]", params[1]).replaceAll("#3[f]", params[2]).replaceAll("#4[f]", params[3]).replaceAll("#5[f]", params[4]).replaceAll("#6[f]", params[5]).replaceAll("#7[f]", params[6]).replaceAll("#8[f]", params[7]).replaceAll("#9[f]", params[8]).replaceAll("#10[f]", params[9]).replaceAll("#11[f]", params[10]).replaceAll("#12[f]", params[11]).replaceAll("#1[p]", rn(params[0] * 100) + "%").replaceAll("#2[p]", rn(params[1] * 100) + "%").replaceAll("#3[p]", rn(params[2] * 100) + "%").replaceAll("#4[p]", rn(params[3] * 100) + "%").replaceAll("#5[p]", rn(params[4] * 100) + "%").replaceAll("#6[p]", rn(params[5] * 100) + "%").replaceAll("#7[p]", rn(params[6] * 100) + "%").replaceAll("#8[p]", rn(params[7] * 100) + "%").replaceAll("#9[p]", rn(params[8] * 100) + "%").replaceAll("#10[p]", rn(params[9] * 100) + "%").replaceAll("#11[p]", rn(params[10] * 100) + "%").replaceAll("#12[p]", rn(params[11] * 100) + "%")
        return PP.replaceAll("#", "</color>").replaceAll("@", "<color style='color:#f29e38;'>")
    }

    function rn(n) {
        if (!n.toString().includes('.')) return n.toString()
        var s = n.toString().substring(n.toString().indexOf('.'))
        if (s.includes('999')) return n.toFixed(s.indexOf('999') - 1)
        if (s.includes('000')) return n.toFixed(s.indexOf('000') - 1)
        return n.toString()
    }

    $('body').on('change', '.stat_ver_choose select', function () {
        unchanged = 0
        this_avatar_cur_ver = $(this).val()
        renderAvatar(cur_avatar_page)
    })

    $('body').on('change', '.stat_ver_choose_w select', function () {
        this_weapon_cur_ver = $(this).val()
        $('.weapon_skill_name').html(_weaponskill[this_weapon.Skill][this_weapon_cur_ver].Name)
        $('.weapon_skill').empty().render({
            p: `[[.]]`.replaceAll("<color style='color:#f29e38;'> <b>", "<color style='color:#f29e38;'>").replaceAll("<color style='color:#f29e38;'><b>", "<color style='color:#f29e38;'>").replaceAll("</b> </color>", "</color>").replaceAll("</b></color>", "</color>").replaceAll("<b>", ""),
            data: _weaponskill[this_weapon.Skill][this_weapon_cur_ver].Desc
        })
    })


    $('body').on('dblclick', '.title', function () {
        $('.area').hide()
        $('.a_w_r').hide()
        $('.rar').hide()
    })

    $('body').on('click', '.title', function () {
        $('.area').show()
        $('.a_w_r').show()
        $('.rar').show()
    })

    function show_cl() {
        $('.cl_all').show()
        $('.__cl').css('background-color', '#27363E')
        $('.__cl').css('color', '#ddd')
        $('.__up').css('background-color', '#fff')
        $('.__up').css('color', '#000')
        $('.__hn').css('background-color', '#fff')
        $('.__hn').css('color', '#000')
    }

    function hide_cl() {
        $('.cl_all').hide()
        $('.__cl').css('background-color', '#fff')
        $('.__cl').css('color', '#000')
    }

    function show_up() {
        $('.up_all').show()
        $('.__up').css('background-color', '#27363E')
        $('.__up').css('color', '#ddd')
        $('.__cl').css('background-color', '#fff')
        $('.__cl').css('color', '#000')
        $('.__hn').css('background-color', '#fff')
        $('.__hn').css('color', '#000')
    }

    function hide_up() {
        $('.up_all').hide()
        $('.__up').css('background-color', '#fff')
        $('.__up').css('color', '#000')
    }

    function show_hn() {
        $('.hn_all').show()
        $('.__hn').css('background-color', '#27363E')
        $('.__hn').css('color', '#ddd')
        $('.__up').css('background-color', '#fff')
        $('.__up').css('color', '#000')
        $('.__cl').css('background-color', '#fff')
        $('.__cl').css('color', '#000')
    }

    function hide_hn() {
        $('.hn_all').hide()
        $('.__hn').css('background-color', '#fff')
        $('.__hn').css('color', '#000')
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
        $('.content_2').empty()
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

    function plus(n) {
        return '<color style="font-size:0.86em;position:relative">＋' + n + '</color>'
    }

    function dif_pre(a, b) {
        var aa = a
        var bb = b
        if (lang3 == "CH" || lang3 == "JP") {
            return diffCH.diff(aa, bb)
        } else {
            return diffEN.diff(aa, bb)
        }
    }

    function dif(a, b, l) {
        var p_a = a.replaceAll("</color>", "#").replaceAll("<color style='color:#f29e38;'>", "@").replaceAll("<color style='color:#f29e38'>", "@").replaceAll("<color style=\"color:#f29e38;\">", "@").replaceAll("<color style=\"color:#f29e38\">", "@").replaceAll("<u>", "").replaceAll("</u>", "")
        var p_b = b.replaceAll("</color>", "#").replaceAll("<color style='color:#f29e38;'>", "@").replaceAll("<color style='color:#f29e38'>", "@").replaceAll("<color style=\"color:#f29e38;\">", "@").replaceAll("<color style=\"color:#f29e38\">", "@").replaceAll("<u>", "").replaceAll("</u>", "")
        var predif = dif_pre(p_a, p_b)
        var o_ = 0
        var a_ = 0
        var d_ = 0
        var out = ""
        predif.forEach(function (u) {
            if (u.added) {
                out += "<span style='background-color:$006600'>" + u.value + "</span>"
                a_ += u.value.replaceAll("</color>", "").replaceAll("<br>", "").replaceAll("<color style='color:#f29e38;'>", "").replaceAll("<color style='color:#f29e38'>", "").length
            } else if (u.removed) {
                out += "<span style='background-color:$880000'><del>" + u.value + "</del></span>"
                d_ += u.value.replaceAll("</color>", "").replaceAll("<br>", "").replaceAll("<color style='color:#f29e38;'>", "").replaceAll("<color style='color:#f29e38'>", "").length
            } else {
                out += u.value
                o_ += u.value.replaceAll("</color>", "").replaceAll("<br>", "").replaceAll("<color style='color:#f29e38;'>", "").replaceAll("<color style='color:#f29e38'>", "").length
            }
        })
        if (predif.length > l || a_ > o_ || d_ > o_) {
            out = p_a + "<br>@↓↓#<br>" + p_b
        }
        return out.replaceAll("#", "</color>").replaceAll("@", "<color style='color:$f29e38;'>")
    }

})