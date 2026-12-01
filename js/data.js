/**
 * 历史档案馆 · 统一数据核心
 *
 * 实体类型: war | person | tech | topic | dynasty
 * 所有实体包含:
 *   基础: id, type, name, summary
 *   时间: dateRange / era
 *   关系: relations { people, wars, techs, events, topics, precedes, follows }
 *
 * 参考来源: 见每个实体末尾的 references 字段
 *
 * [扩展指南]
 * 按以下模板添加新实体即可自动生效:
 *   dynastyId: { type:'dynasty', id:'dynastyId', name:'...', relations:{ wars:[] } }
 *   warId:     { type:'war', id:'warId', name:'...', phases:[], relations:{ people:[] } }
 *   personId:  { type:'person', id:'personId', name:'...', relations:{ participatedIn:[] } }
 *   techId:    { type:'tech', id:'techId', name:'...', relations:{ appliedIn:[] } }
 */
const DB = {

  // ============================================================
  //  一、明朝
  // ============================================================
  ming: {
    type: 'dynasty',
    id: 'ming',
    name: '明朝',
    nameEn: 'Ming Dynasty',
    dateRange: '1368年 — 1644年（南明至1662年）',
    summary: '明朝是中国历史上最后一个由汉族建立的大一统王朝。开国皇帝朱元璋，历经十六帝，享国276年。永乐年间迁都北京，郑和下西洋，编修《永乐大典》。明中后期内阁制度成熟，张居正改革一度中兴。1644年被李自成攻破北京，南明延续至1662年。',

    emperorList: [
      { id:'hongwu', name:'朱元璋', title:'明太祖', reign:'1368-1398', eraNames:['洪武'],
        summary:'明朝开国皇帝。出身贫农，参加红巾军起义，击败陈友谅、张士诚，北伐灭元。废丞相、设六部、建卫所制、推行屯田。胡蓝之狱虽牵连甚广，但奠定了明朝近三百年的基业。',
        achievements:['推翻元朝','创立卫所制','废丞相强化皇权','制定大明律'],
        failures:['胡蓝之狱株连数万','设廷杖辱士大夫','分封诸王埋下隐患'] },
      { id:'yongle', name:'朱棣', title:'明成祖', reign:'1402-1424', eraNames:['永乐'],
        summary:'朱元璋第四子。通过靖难之役夺位。迁都北京，派郑和七下西洋，编修《永乐大典》，五征漠北，设奴儿干都司经略东北。永乐时期为明朝全盛。',
        achievements:['迁都北京','郑和下西洋','编修永乐大典','五征漠北','设内阁制度'],
        failures:['靖难清洗建文旧臣','设东厂开宦官专权先河','下西洋耗费巨大'] },
      { id:'renxuan', name:'朱高炽/朱瞻基', title:'明仁宗/明宣宗', reign:'1424-1435', eraNames:['洪熙','宣德'],
        summary:'仁宣之治。停止大规模用兵，与民休息。从安南撤兵。三杨（杨士奇、杨荣、杨溥）辅政，政治清明。是明代的黄金时期。',
        achievements:['仁宣之治','停止对外扩张','政治清明'] },
      { id:'zhengtong', name:'朱祁镇', title:'明英宗', reign:'1435-1449/1457-1464', eraNames:['正统','天顺'],
        summary:'两次登基的皇帝。宠信宦官王振，1449年亲征瓦剌在土木堡被俘。其弟朱祁钰被立为帝。1457年夺门之变复辟，杀于谦。晚年废除嫔妃殉葬。',
        failures:['土木堡之变','杀于谦自毁长城'] },
      { id:'hongzhi', name:'朱祐樘', title:'明孝宗', reign:'1487-1505', eraNames:['弘治'],
        summary:'弘治中兴。明朝中期少有的贤君。勤政爱民，不近声色，罢免宦官势力，重用刘健、谢迁等贤臣。',
        achievements:['弘治中兴','罢免宦官','减轻赋税'] },
      { id:'jiajing', name:'朱厚熜', title:'明世宗', reign:'1521-1567', eraNames:['嘉靖'],
        summary:'以藩王入继。大礼议之争确立皇权。中期后沉迷炼丹二十余年不上朝。严嵩专权，东南倭寇猖獗，北方俺答汗屡犯（庚戌之变）。',
        failures:['二十余年不上朝','严嵩专权','炼丹修道'] },
      { id:'wanli', name:'朱翊钧', title:'明神宗', reign:'1572-1620', eraNames:['万历'],
        summary:'明朝在位最长（48年）。前十年张居正改革（一条鞭法），国力强盛。万历三大征全胜。国本之争后三十年不上朝，但中央机器仍维持运转。',
        achievements:['张居正改革','万历三大征','援朝抗倭'],
        failures:['三十年不上朝','国本之争','辽东局势恶化'] },
      { id:'chongzhen', name:'朱由检', title:'明思宗', reign:'1627-1644', eraNames:['崇祯'],
        summary:'末代皇帝。即位后铲除魏忠贤，但刚愎自用。天灾不断、农民起义蜂起、后金步步紧逼。1644年李自成攻破北京，自缢煤山。',
        failures:['冤杀袁崇焕','频繁更换阁臣','两线作战顾此失彼'] }
    ],

    overview: {
      government: '废丞相、设六部、建内阁。地方三司分权。厂卫（锦衣卫、东厂）为皇帝直接控制的特务机构。',
      economy: '农业为基础，屯田兴修水利。景德镇瓷器、苏杭丝绸闻名世界。白银货币化，一条鞭法折银征赋。江南出现资本主义萌芽。',
      military: '卫所制，军户世袭。明中期后改为募兵制（戚家军）。神机营为世界最早火器部队之一。海军在15世纪居世界首位。',
      culture: '王阳明心学影响深远。四大奇书（三国、水浒、西游、金瓶梅）成书于明代。《永乐大典》为中国最大类书。',
      technology: '造船（郑和宝船）、火器（红衣大炮）、印刷（活字套色）、医学（本草纲目）、农学（天工开物）、地理学（徐霞客游记）。'
    },

    timeline: [
      { date:'1368年', title:'明朝建立', description:'朱元璋在应天称帝', type:'milestone' },
      { date:'1380年', title:'废丞相', description:'胡惟庸案后废除丞相制度', type:'milestone' },
      { date:'1405年', title:'郑和首下西洋', description:'郑和率船队首次远航', type:'diplomacy' },
      { date:'1421年', title:'迁都北京', description:'明成祖正式迁都', type:'milestone' },
      { date:'1449年', title:'土木堡之变', description:'明英宗被瓦剌俘虏，明朝由盛转衰', type:'milestone' },
      { date:'1572年', title:'张居正改革', description:'推行一条鞭法', type:'reform' },
      { date:'1592年', title:'援朝抗倭', description:'明朝派兵入朝抗击日本', type:'war' },
      { date:'1619年', title:'萨尔浒之战', description:'明军四路伐后金被努尔哈赤击败', type:'war' },
      { date:'1644年', title:'明朝灭亡', description:'李自成攻破北京，崇祯自缢', type:'milestone' }
    ],

    relations: { /* 关联战争：鄱阳湖之战、靖难之役等（待添加）*/ },

    references: ['张廷玉等《明史》','孟森《明清史讲义》','黄仁宇《万历十五年》','顾诚《南明史》']
  },

  // ============================================================
  //  二、四渡赤水
  // ============================================================
  chishui: {
    type: 'war',
    id: 'chishui',
    name: '四渡赤水',
    nameEn: 'Four Crossings of the Chishui River',
    front: 'chinese',
    era: '中国革命战争 · 长征',
    dateRange: '1935年1月19日 — 3月22日',
    summary: '四渡赤水是中央红军长征中的关键战役。毛泽东指挥3万余红军，在蒋介石调集的40余万大军的缝隙中穿插机动，四次往返渡过赤水河，最终南渡乌江、威逼贵阳、跳出包围圈。此役被毛泽东称为"得意之笔"。',

    belligerents: {
      red: {
        name:'中央红军（红一方面军）', shortName:'红军', color:'#b8483c',
        commander: { name:'朱德（总司令）', 'de facto':'毛泽东（三人军事指挥小组）' },
        strength: [
          { label:'总兵力', value:'约3万余人', detail:'实际战斗人员约2.5万，弹药极度匮乏' },
          { label:'轻武器', value:'约2万余支步枪', detail:'每枪平均不足20发子弹' },
          { label:'重武器', value:'极少', detail:'仅有少量迫击炮，山炮多已丢弃' },
          { label:'后勤', value:'极度困难', detail:'每人携带3-5天干粮' }
        ]
      },
      blue: {
        name:'国民党军（中央军及地方军阀）', shortName:'国民党军', color:'#3a5a7a',
        commander: { name:'蒋介石（军事委员会委员长）', frontline:'薛岳（前敌总指挥）' },
        strength: [
          { label:'总兵力', value:'约40余万人', detail:'中央军约10万，川军12万，黔军5万，滇军4万等' },
          { label:'空军', value:'拥有制空权', detail:'约50架飞机用于侦察和轰炸' },
          { label:'后勤', value:'相对充足', detail:'有稳定后方补给线，但各军阀协调不畅' },
          { label:'士气', value:'参差不齐', detail:'地方军阀各有算盘、保存实力' }
        ]
      }
    },

    phases: [
      { id:'first', title:'一渡赤水', date:'1月19日—29日',
        subTitle:'土城之战失利，西渡入川南',
        summary:'红军从遵义北上计划北渡长江，在土城与川军郭勋祺部激战失利。毛泽东当机立断放弃渡江计划，1月29日在土城、猿猴渡口西渡赤水河进入川南扎西。',
        details:['1月24日红一军团攻占土城','1月27-28日青杠坡战斗，原以为川军两个团实则六个团约1.2万人','红军伤亡约2000人','1月28日晚毛泽东决定放弃北渡长江计划','1月29日凌晨全军西渡赤水河'],
        result:'避免了在土城被合围，但北渡长江目标未实现',
        casualties:{red:'约2000人',blue:'约3000人'} },
      { id:'second', title:'二渡赤水', date:'2月11日—28日',
        subTitle:'回师黔北·娄山关大捷·再占遵义',
        summary:'红军在扎西完成整编后，突然掉头东进，2月18-21日在太平渡、二郎滩东渡赤水河。2月25日攻占娄山关（"雄关漫道真如铁"），2月28日再占遵义，击溃吴奇伟纵队两个师。',
        details:['2月5-9日扎西会议通过遵义会议决议、完成整编','2月18-21日在太平渡、二郎滩二渡赤水','2月25-26日娄山关战斗，彭德怀指挥红三军团主攻','2月28日再占遵义，歼敌约5000人、俘3000人'],
        result:'长征以来最大胜利，歼敌约2个师又8个团',
        casualties:{red:'约3000人',blue:'约8000人（含俘3000）'} },
      { id:'third', title:'三渡赤水', date:'3月16日—17日',
        subTitle:'茅台佯动，示形惑敌',
        summary:'红军在茅台镇三渡赤水，公开大张旗鼓西进川南，做出北渡长江姿态。国民党军主力被吸引西调，为红军最终的南下突围创造了条件。',
        result:'成功的战略佯动，调动国民党军主力西去' },
      { id:'fourth', title:'四渡赤水', date:'3月20日—22日',
        subTitle:'秘密回渡·南渡乌江·跳出包围圈',
        summary:'当国民党大军被吸引至川南时，红军突然秘密掉头东进，在太平渡、二郎滩、九溪口第四次渡过赤水河。随后迅速南进，3月29-31日在梯子岩、江口强度乌江，直逼贵阳。蒋介石急调滇军"救驾"，正好中了毛泽东调出滇军的计策。',
        details:['3月20日晚红军秘密东渡赤水（四渡），无线电静默','3月21-28日迅速南下，从敌军缝隙中穿插','3月29-31日在梯子岩等渡口强度乌江','4月2日威逼贵阳，调出滇军'],
        result:'红军跳出40万大军合围圈，彻底扭转长征初期被动局面',
        casualties:{red:'约数百人',blue:'约3000-5000人'} }
    ],

    mapConfig: {
      width:700, height:500,
      terrain:[{x:26,y:8,label:'四川'},{x:10,y:42,label:'云南'},{x:55,y:80,label:'贵州'}],
      cities:[
        {id:'zunyi',name:'遵义',x:50,y:68,type:'capital'},
        {id:'tucheng',name:'土城',x:40,y:38,type:'city'},
        {id:'zhaxi',name:'扎西',x:22,y:30,type:'city'},
        {id:'loushan',name:'娄山关',x:47,y:60,type:'fortress'},
        {id:'maotai',name:'茅台',x:32,y:55,type:'crossing'},
        {id:'wujiang',name:'乌江渡',x:56,y:77,type:'crossing'},
        {id:'guiyang',name:'贵阳',x:50,y:92,type:'city'}
      ],
      rivers:[
        {id:'chishui_r',name:'赤水河',path:'M 60,15 Q 50,30 40,40 Q 30,50 32,60',labelX:38,labelY:48},
        {id:'wujiang_r',name:'乌江',path:'M 65,72 Q 58,78 52,82',labelX:55,labelY:82}
      ],
      phases:{
        prelude:{label:'战前态势',description:'遵义会议后红军在黔北被40万国民党军合围',
          units:[{x:50,y:68,rx:5,ry:3.5,color:'#b8483c',opacity:.5,label:'红军'}],
          arrows:[{path:'M 50,62 Q 50,40 50,20',color:'#b8483c',thick:false,dashed:true,label:'意图北渡'}]},
        first:{label:'一渡',description:'土城失利后西渡赤水',
          units:[{x:22,y:30,rx:4,ry:3,color:'#b8483c',opacity:.5,label:'红军'}],
          arrows:[{path:'M 50,68 Q 48,50 42,40 Q 38,35 22,30',color:'#b8483c',thick:true,label:'①'}]},
        second:{label:'二渡',description:'回师东进，娄山关大捷',
          units:[{x:50,y:68,rx:4.5,ry:3,color:'#b8483c',opacity:.5,label:'红军'}],
          arrows:[{path:'M 22,30 Q 30,38 35,44 Q 40,50 50,68',color:'#b8483c',thick:true,label:'②'}]},
        third:{label:'三渡',description:'茅台佯动惑敌',
          units:[{x:32,y:55,rx:4,ry:2.5,color:'#b8483c',opacity:.4,label:'红军'}],
          arrows:[{path:'M 50,68 Q 42,60 35,56',color:'#b8483c',thick:true,label:'③'}]},
        fourth:{label:'四渡',description:'秘密东渡，南渡乌江跳出包围圈',
          units:[{x:52,y:78,rx:4,ry:2.5,color:'#b8483c',opacity:.5,label:'红军'}],
          arrows:[{path:'M 32,55 Q 38,60 45,66 Q 50,70 52,78',color:'#b8483c',thick:true,label:'④'}]}
      }
    },

    timeline: [
      { date:'1935-01-15', title:'遵义会议', description:'纠正博古李德路线，毛泽东进入领导核心', type:'milestone' },
      { date:'1935-01-29', title:'一渡赤水', description:'土城、猿猴渡口西渡', type:'crossing' },
      { date:'1935-02-18', title:'二渡赤水', description:'太平渡、二郎滩东渡', type:'crossing' },
      { date:'1935-02-25', title:'娄山关战斗', description:'红三军团攻占娄山关', type:'battle' },
      { date:'1935-02-28', title:'再占遵义', description:'击溃吴奇伟两个师', type:'battle' },
      { date:'1935-03-16', title:'三渡赤水', description:'茅台西渡，示形惑敌', type:'crossing' },
      { date:'1935-03-20', title:'四渡赤水', description:'秘密东渡跳出包围圈', type:'crossing' },
      { date:'1935-03-29', title:'南渡乌江', description:'强度乌江，威逼贵阳', type:'milestone' }
    ],

    relations: { belongs: ['longMarch'], people: ['mao','zhouenlai','pengdehuai','linbiao','liubocheng'] },
    references: ['《中国工农红军长征史》军事科学出版社','《毛泽东军事文选》']
  },

  // ============================================================
  //  三、斯大林格勒战役（含天王星反攻、冬季风暴救援、指环行动）
  // ============================================================
  stalingrad: {
    type: 'war',
    id: 'stalingrad',
    name: '斯大林格勒战役',
    nameEn: 'Battle of Stalingrad',
    era: '第二次世界大战 · 苏德战场',
    front: 'soviet',
    dateRange: '1942年7月17日 — 1943年2月2日',
    summary: '斯大林格勒战役是二战东线最关键的转折点。德军第6集团军在1942年夏季推进至伏尔加河畔，与苏军经历了半年的巷战。战役由三个阶段组成：苏联守城阶段、苏军天王星反攻（合围第6集团军）阶段、德军冬季风暴救援失败和苏军指环行动收紧包围圈阶段。1943年2月2日被围德军投降。此后苏军在东线转入战略反攻。',

    belligerents: {
      red: {
        name:'苏联红军', shortName:'苏军',
        commander:{
          name:'最高统帅部代表：朱可夫、华西列夫斯基',
          frontline:'瓦图京（西南方面军）、罗科索夫斯基（顿河方面军）、叶廖缅科（斯大林格勒方面军）',
          city:'崔可夫（第62集团军守城）',
          remark:'天王星计划利用德军两翼罗马尼亚军队的薄弱点，以坦克部队向纵深突击。'
        },
        strength:[
          {label:'总兵力',value:'约110万人',detail:'反攻阶段，西南方面军39.8万、顿河方面军28.5万、斯大林格勒方面军42.9万'},
          {label:'坦克',value:'约1463辆',detail:'含T-34、KV-1'},
          {label:'火炮',value:'约15500门',detail:'含喀秋莎火箭炮'},
          {label:'飞机',value:'约1350架',detail:'含伊尔-2、雅克-1/7'}
        ]
      },
      blue: {
        name:'德国国防军及盟军', shortName:'轴心国军',
        commander:{
          name:'B集团军群：魏克斯', army:'第6集团军：保卢斯',
          panzer:'第4装甲集团军：霍特',
          allies:'罗马尼亚第3/4集团军、意大利第8集团军、匈牙利第2集团军',
          remark:'德军主力陷于巷战，两翼由战力低下的罗马尼亚军防守'
        },
        strength:[
          {label:'总兵力',value:'约101万人',detail:'德军约40万、罗马尼亚军25万、意大利22万、匈牙利14万'},
          {label:'坦克',value:'约675辆',detail:'三号、四号坦克为主；罗马尼亚军为过时R-2'},
          {label:'飞机',value:'约1216架',detail:'含Bf-109、Ju-87、He-111'},
          {label:'燃料',value:'严重短缺',detail:'补给线长达2500公里'}
        ]
      }
    },

    phases: [
      { id:'street', title:'巷战阶段', date:'1942年9月13日 — 11月18日',
        subTitle:'逐街逐屋的残酷消耗战',
        summary:'9月13日德军进入市区，巷战开始。崔可夫第62集团军死守马马耶夫岗、红十月厂等据点。苏军前沿距德军仅"一颗手榴弹距离"，使德军空中优势无法发挥。苏军秘密在两翼集结反攻兵力。',
        details:['9月13日德军攻入市区','9月14日德军占领马马耶夫岗','10月14日德军最大规模进攻拖拉机厂','11月11日德军最后一次大规模进攻','苏军完成了天王星反攻的兵力集结'],
        result:'巷战消耗了德军的精锐步兵，而苏军完成了反攻准备',
        casualties:{red:'约16万',blue:'约10万'} },
      { id:'uranus_north', title:'天王星·北翼突破', date:'1942年11月19日',
        subTitle:'瓦图京突破罗马尼亚第3集团军 — 天王星行动第一阶段',
        summary:'11月19日7时20分，西南方面军和顿河方面军发起80分钟炮火准备，随后总攻。罗马尼亚第3集团军迅速崩溃，苏军坦克向卡拉奇方向推进30-35公里。',
        details:['7:20 炮火准备（3500门火炮）','第5坦克集团军和第21集团军突击','北翼推进30-35公里','罗第3集团军基本失去战斗力'],
        result:'北翼突破成功，苏军打开了通往德军后方的通道。',
        casualties:{red:'约3000',blue:'罗军约15000+德军约1000'} },
      { id:'uranus_south', title:'天王星·南翼突破', date:'1942年11月20日',
        subTitle:'叶廖缅科突破罗马尼亚第4集团军 — 天王星行动第二阶段',
        summary:'斯大林格勒方面军从城南发起进攻，突破罗马尼亚第4集团军防线，第13机械化军北上，与北翼形成钳形。',
        details:['8:00 炮火准备','第57、51集团军突破防线','第13机械化军北上'],
        result:'南翼突破成功，苏军南北钳形攻势基本形成。',
        casualties:{red:'约2500',blue:'罗军约12000'} },
      { id:'encircle', title:'合围完成', date:'1942年11月21日 — 23日',
        subTitle:'卡拉奇会师，30万德军被围 — 天王星行动第三阶段',
        summary:'第26坦克军奇袭顿河大桥。11月23日16时南北两军在苏维埃农庄会师，合围第6集团军全部和第4装甲集团军一部共约30万人。希特勒命令保卢斯"坚守"，拒绝了立即突围的建议。',
        details:['11月21日第26坦克军奇袭顿河大桥','11月22日保卢斯放弃突围机会','11月23日16时会师，合围圈封闭'],
        result:'30万轴心国军被围。保卢斯尚有突围机会但希特勒严令坚守。战后史学家普遍认为，如果保卢斯在11月23日立即向西突围，第6集团军有很大可能成功突围。',
        casualties:{blue:'约30万人被围（德军27万+罗军2.5万）'},
        notes:[{label:'约30万人被围',detail:'此数为合围时第6集团军全部（20个德国师）加第4装甲集团军第4军（2个师）的总兵力。其中德军约27万人，罗马尼亚军约2.5万人。另有说法为33万人（含意大利和匈牙利附属部队）。Glantz & House《斯大林格勒》第310-312页给出27万人；《苏联军事百科全书》第8卷"斯大林格勒战役"条目给出33000（应指存活）和约28万人。此处取较通用的约30万人。',source:'David M. Glantz & Jonathan M. House, "Stalingrad: The Fateful Siege, 1942-1943" (1999), pp.310-312'}]
      },
      { id:'winterstorm', title:'冬季风暴救援', date:'1942年12月12日 — 12月24日',
        subTitle:'曼施坦因发起救援，被"小土星"计划击退',
        summary:'12月12日，曼施坦因元帅发起"冬季风暴"行动，以第4装甲集团军（霍特）从南部向被围的第6集团军方向突击。德军一度推进至距包围圈仅40公里处。但苏军同时发起了"小土星"行动——打击德军侧翼的意大利第8集团军，威胁罗斯托夫。曼施坦因被迫抽调装甲部队支援侧翼。保卢斯因燃料不足（仅够坦克行驶30公里）和希特勒的命令，未在德军推进到最近点时尝试突围。12月24日苏军突破意大利军防线，"冬季风暴"失败。',
        details:['12月12日霍特第4装甲集团军从科捷利尼科沃出发向北推进','12月19日德军推进至米什科瓦河畔，距包围圈约40公里','苏军第2近卫集团军（马利诺夫斯基）南下堵截','12月16日苏军发起小土星行动，打击意大利第8集团军','意大利军溃败，曼施坦因被迫调霍特救援侧翼','保卢斯始终未接到突围命令——希特勒和曼施坦因均未明确下令突围'],
        result:'冬季风暴救援失败。被围的第6集团军最后的希望破灭。保卢斯的燃料和弹药已仅够维持数周。约10万名德军士兵将在包围圈内度过最后一个圣诞节。',
        casualties:{red:'约15000',blue:'约20000（含意大利军溃败损失）'} },
      { id:'ring', title:'指环行动与保卢斯投降', date:'1943年1月10日 — 2月2日',
        subTitle:'苏军收紧包围圈，第6集团军覆灭',
        summary:'1943年1月初，罗科索夫斯基指挥顿河方面军发起"指环"行动，以7000门火炮从四面八方向被围德军收紧包围圈。德军的防线逐步瓦解——皮托姆尼克机场（最后的补给来源）于1月14日陷落。1943年1月30日希特勒晋升保卢斯为元帅——暗示他应自杀（没有德国元帅被俘的先例）。但保卢斯于1月31日投降。2月2日北部集群投降。',
        details:['1月8日苏军向保卢斯发出最后通牒，被拒绝','1月10日指环行动开始——苏军从各方向收紧包围圈','1月14日皮托姆尼克机场陷落，德军空中补给彻底断绝','1月22日古姆拉克机场陷落','1月24日保卢斯请求希特勒允许投降，遭拒','1月30日希特勒晋升保卢斯为元帅','1月31日保卢斯在位于百货公司地下的司令部投降','2月2日北部集群投降。第6集团军从30万人到最终仅约9万人被俘（其中仅约5000人在战后返回德国）'],
        result:'1943年2月2日，斯大林格勒战役结束。德军及轴心国军队共损失约150万人（整个战役期间的总伤亡和被俘数）。保卢斯成为德国历史上第一位向敌军投降的元帅。斯大林格勒战役彻底终结了德军的东线攻势。',
        casualties:{red:'约50万（整个战役累计）',blue:'约30万人被围中约15万阵亡、约9万被俘、约3万伤兵撤离（空运）'},
        notes:[{label:'第一位向敌军投降的元帅',detail:'希特勒晋升保卢斯为元帅的潜台词是：德国历史上没有元帅被俘的先例。保卢斯应当自杀。但保卢斯选择投降。他在被俘后加入了苏联支持的"自由德国"全国委员会，战后在纽伦堡作为证人出庭。1953年获释返回东德。',source:'Antony Beevor, "Stalingrad" (1998), Chapter XX: "Paulus"; 保卢斯自述《我投降》'}]
      }
    ],

    mapConfig: {
      width:700, height:550,
      terrain:[{x:50,y:5,label:'斯大林格勒地域'}],
      cities:[
        {id:'stgrad',name:'斯大林格勒',x:82,y:46,type:'capital'},
        {id:'kalach',name:'卡拉奇',x:48,y:54,type:'city'},
        {id:'seraf',name:'谢拉菲莫维奇',x:20,y:20,type:'city'},
        {id:'shar',name:'沙尔平斯基地',x:55,y:75,type:'city'}
      ],
      rivers:[
        {id:'volga',name:'伏尔加河',path:'M 88,8 Q 91,30 88,50 Q 86,70 88,90',labelX:92,labelY:50},
        {id:'don',name:'顿河',path:'M 28,10 Q 25,25 32,35 Q 40,45 46,50',labelX:16,labelY:38}
      ],
      phases:{
        prelude:{label:'战前态势（至11.18）',description:'德军主力牵制在市区，两翼由罗马尼亚军防守',
          units:[
            {x:82,y:46,rx:5,ry:4,color:'#6a6a6a',opacity:.5,label:'第6集团军'},
            {x:35,y:30,rx:6,ry:3,color:'#4a6a7a',opacity:.35,label:'罗第3集'},
            {x:58,y:78,rx:5.5,ry:3,color:'#4a6a7a',opacity:.35,label:'罗第4集'},
            {x:22,y:34,rx:4.5,ry:3.5,color:'#b8483c',opacity:.25,label:'西南方面军'},
            {x:34,y:42,rx:4,ry:3,color:'#b8483c',opacity:.2,label:'顿河方面军'},
            {x:65,y:68,rx:5,ry:3.5,color:'#b8483c',opacity:.25,label:'斯大林格勒方面军'}
          ]},
        north:{label:'11.19 北翼',description:'西南方面军突破罗马尼亚第3集团军',
          units:[{x:82,y:46,rx:4.5,ry:3.5,color:'#6a6a6a',opacity:.4,label:'第6集团军'}],
          arrows:[{path:'M 22,34 Q 30,40 38,48',color:'#b8483c',thick:true,label:'北线'}]},
        south:{label:'11.20 南翼',description:'斯大林格勒方面军突破罗马尼亚第4集团军',
          arrows:[{path:'M 60,70 Q 55,62 50,56',color:'#b8483c',thick:true,label:'南线'}]},
        encircle:{label:'11.23 合围',description:'南北两军卡拉奇会师',
          units:[{x:65,y:48,rx:8,ry:7,color:'#6a6a6a',opacity:.3,label:'被围德军~30万'}],
          arrows:[
            {path:'M 25,36 Q 35,45 46,52',color:'#b8483c',thick:true},
            {path:'M 60,70 Q 52,60 48,54',color:'#b8483c',thick:true}
          ]}
      }
    },

    timeline: [
      { date:'1942-06-28', title:'蓝色方案开始', description:'德军夏季攻势，目标斯大林格勒和高加索', type:'milestone' },
      { date:'1942-09-13', title:'巷战开始', description:'德军攻入市区，崔可夫第62集团军死守', type:'battle' },
      { date:'1942-11-19', title:'天王星·北翼', description:'西南方面军突破罗马尼亚防线', type:'battle' },
      { date:'1942-11-23', title:'合围完成', description:'南北两军在卡拉奇会师，30万轴心国军队被围', type:'milestone' },
      { date:'1942-12-12', title:'冬季风暴救援', description:'曼施坦因发起救援，被苏军小土星行动击退', type:'battle' },
      { date:'1943-01-10', title:'指环行动', description:'苏军收紧包围圈，第6集团军防线瓦解', type:'battle' },
      { date:'1943-01-31', title:'保卢斯投降', description:'被围的第6集团军覆灭', type:'milestone' },
      { date:'1943-02-02', title:'战役结束', description:'轴心国共损失约150万人，东线转折点', type:'milestone' }
    ],

    personRoles: {
      zhukov: '最高统帅部代表，天王星反攻的策划者和协调者',
      paulus: '第6集团军司令，被围后因希特勒严令坚守而最终投降',
      chuikov: '第62集团军司令，斯大林格勒城防的指挥者，以巷战战术著称',
      manstein: '南方集团军群司令，发起冬季风暴救援行动，失败'
    },

    relations: { people: ['zhukov','paulus','chuikov','manstein'], techs: ['t34','katyusha','stuka'], leadsTo: ['kursk'] },
    references: ['David Glantz "Stalingrad" (1999)','Antony Beevor "Stalingrad" (1998)','朱可夫《回忆与思考》','《苏联军事百科全书》第8卷']
  },

  // ============================================================
  //  四、莫斯科战役
  // ============================================================
  moscow: {
    type: 'war', id: 'moscow',
    name: '莫斯科战役',
    nameEn: 'Battle of Moscow',
    era: '第二次世界大战 · 苏德战场',
    front: 'soviet',
    dateRange: '1941年9月30日 — 1942年1月7日',
    summary: '莫斯科战役是德军在二战中的第一次重大失败。德军"台风"行动（9月30日）企图在冬季前攻占莫斯科，前锋一度推进至距市中心20余公里。但苏军于12月5日全线反攻，将德军击退150-300公里。此役打破了德军不可战胜的神话。',

    belligerents: {
      red: {
        name:'苏联红军', shortName:'苏军',
        commander:{name:'斯大林',frontline:'朱可夫（西方面军，10.10接任）',formations:'西方面军、加里宁方面军、布良斯克方面军'},
        strength:[
          {label:'总兵力',value:'约125万',detail:'含大量民兵'},
          {label:'坦克',value:'约990辆',detail:'含T-34、KV-1，从远东和西伯利亚调来'},
          {label:'飞机',value:'约1050架',detail:'含伊尔-2、雅克-1'},
          {label:'关键',value:'远东援军',detail:'佐尔格情报确认日本不北进，西伯利亚精锐调莫斯科'}
        ]
      },
      blue: {
        name:'德国国防军', shortName:'德军',
        commander:{name:'冯·博克（中央集团军群）',army:'古德里安、霍特、赫普纳'},
        strength:[
          {label:'总兵力',value:'约180万',detail:'78个师'},
          {label:'坦克',value:'约1700辆',detail:'三号、四号坦克'},
          {label:'飞机',value:'约1100架',detail:'Bf-109、Ju-87、He-111'},
          {label:'致命弱点',value:'无冬季准备',detail:'未配冬装，12月-40℃，大量冻伤冻死'}
        ]
      }
    },

    phases: [
      { id:'typhoon', title:'"台风"行动', date:'9月30日—10月20日',
        subTitle:'三路合围，苏军损失惨重',
        summary:'9月30日古德里安从南翼率先发动。10月2日中路发起主攻。德军在维亚济马和布良斯克方向完成双重合围。苏军损失约67万人，但被围部队的顽强抵抗为莫斯科争取了关键时间。',
        details:['9月30日古德里安从南翼发动','10月2日中路德军发起主攻','10月7日维亚济马合围约45万人','布良斯克合围约22万人','朱可夫10月10日接任西方面军司令'],
        result:'德军虽取得重大战果但消耗了近三周时间，未能全歼苏军有生力量',
        casualties:{red:'约67万人被俘',blue:'约5万'} },
      { id:'crisis', title:'莫斯科危急', date:'10月20日—11月30日',
        subTitle:'德军推进至距市中心20余公里',
        summary:'10月20日莫斯科进入紧急状态。11月7日斯大林红场阅兵。11月15日德军最后总攻，南北两翼包抄莫斯科。11月27日德军前锋推进至距市中心27公里处。但西伯利亚援军陆续抵达，气温降至-30℃。',
        details:['10月20日莫斯科紧急状态','11月7日红场阅兵','11月27日德军推进至距莫斯科27公里','西伯利亚援军抵达，气温降至-30℃'],
        result:'德军总攻被阻止，双方力量对比逆转',
        casualties:{red:'约10万',blue:'约7.5万+数万冻伤'} },
      { id:'counter', title:'苏军反攻', date:'12月5日—1月7日',
        subTitle:'全线反攻，德军被击退150-300公里',
        summary:'12月5-6日加里宁方面军和西方面军先后反攻。利用德军兵力分散、无冬季准备的有利时机，向两翼反击。至1942年1月初，战线恢复至10月初状态。希特勒自兼陆军总司令。',
        details:['12月5日加里宁方面军反攻','12月6日西方面军全线反攻','12月8日希特勒下令转入防御','12月18日希特勒自兼陆军总司令'],
        result:'德军第一次重大失败，闪电战神话破灭',
        casualties:{red:'约37万',blue:'约25万+25万冻伤'} }
    ],

    timeline: [
      { date:'1941-09-30', title:'"台风"行动开始', description:'古德里安率先发动', type:'milestone' },
      { date:'1941-10-07', title:'维亚济马合围', description:'西方面军主力被围', type:'battle' },
      { date:'1941-10-20', title:'莫斯科紧急状态', description:'全城转入巷战准备', type:'milestone' },
      { date:'1941-11-07', title:'红场阅兵', description:'斯大林阅兵，部队直赴前线', type:'milestone' },
      { date:'1941-11-27', title:'德军推进最远点', description:'距莫斯科市中心27公里', type:'milestone' },
      { date:'1941-12-05', title:'苏军全线反攻', description:'加里宁方面军率先反攻', type:'milestone' },
      { date:'1942-01-07', title:'反攻结束', description:'德军被击退150-300公里', type:'milestone' }
    ],

    relations: { people: ['zhukov','guderian'], techs: ['t34','katyusha','bf109'], precedes: ['stalingrad'] }
  },

  // ============================================================
  //  五、库尔斯克战役
  // ============================================================
  kursk: {
    type: 'war', id: 'kursk',
    name: '库尔斯克战役',
    nameEn: 'Battle of Kursk',
    era: '第二次世界大战 · 苏德战场',
    front: 'soviet',
    dateRange: '1943年7月5日 — 8月23日',
    summary: '库尔斯克战役是人类历史上最大规模的坦克战。德军发起"堡垒"行动企图消除库尔斯克突出部。苏军准确获得情报建立8道纵深防线。德军在付出巨大代价后仅突破30公里就被阻止。此战之后德军彻底丧失东线战略主动权。',

    belligerents: {
      red: {
        name:'苏联红军', shortName:'苏军',
        commander:{name:'斯大林',deputy:'朱可夫（协调）、华西列夫斯基（预备队）',frontline:'罗科索夫斯基（中央方面军·北线）、瓦图京（沃罗涅日方面军·南线）',reserve:'科涅夫（草原方面军）'},
        strength:[
          {label:'总兵力',value:'约191万',detail:'中央方面军73万、沃罗涅日方面军79万、草原方面军57万'},
          {label:'坦克',value:'约5128辆',detail:'含T-34/76、SU-122、SU-152。数量首次超过德军'},
          {label:'火炮',value:'约31000门',detail:'炮火密度空前'},
          {label:'飞机',value:'约3592架',detail:'苏军首次取得空中优势'}
        ]
      },
      blue: {
        name:'德国国防军', shortName:'德军',
        commander:{name:'希特勒',frontline:'克卢格（北线）、曼施坦因（南线）',army:'莫德尔（第9集团军·北线）、霍特（第4装甲集团军·南线）',remark:'集结最精锐装甲师，含虎式、豹式、斐迪南新式坦克。但进攻推迟数月给了苏军充裕准备时间'},
        strength:[
          {label:'总兵力',value:'约78万',detail:'北线33万+南线45万'},
          {label:'坦克',value:'约2928辆',detail:'含虎式148辆、豹式200辆、斐迪南90辆'},
          {label:'飞机',value:'约2110架',detail:'含Fw-190新战斗机'},
          {label:'致命弱点',value:'无战略预备队',detail:'兵力劣势1:2.4'}
        ]
      }
    },

    phases: [
      { id:'prelude', title:'战前态势与"堡垒"计划', date:'4月—7月4日',
        subTitle:'情报博弈与防御准备',
        summary:'苏军准确获知德军进攻计划，朱可夫建议先防御消耗再反攻。苏军建立纵深300公里的8道防线，集结191万人和5128辆坦克。德军为等待新坦克将进攻从5月推迟至7月。',
        details:['4月15日希特勒签署"堡垒"命令','苏军情报准确获知进攻计划','德军多次推迟进攻，从5月到7月','苏军建立8道防线纵深300公里'],
        result:'推迟进攻为苏军赢得宝贵的防御准备时间' },
      { id:'north', title:'北线防御战', date:'7月5日—12日',
        subTitle:'莫德尔攻势在波内里被粉碎',
        summary:'7月5日3时苏军先发制人实施炮火反准备。德军5:30进攻。第9集团军约1000辆坦克向波内里方向突击。至7月10日仅推进10-15公里。7月12日苏军发起"库图佐夫"行动反攻奥廖尔。',
        details:['7月5日3:00苏军炮火反准备','德军10日仅推进10-15公里','7月12日苏军"库图佐夫"行动反攻'],
        result:'北线德军被阻止，未突破第二道防线' },
      { id:'prokhorovka', title:'南线&普罗霍罗夫卡', date:'7月5日—16日',
        subTitle:'人类史上最大坦克战',
        summary:'南线是主攻方向。霍特第4装甲集团军推进最深35公里。7月12日苏军近卫坦克第5集团军与党卫军第2装甲军在普罗霍罗夫卡遭遇，约1200辆坦克在5×5公里区域激战。苏军当日损失约300辆坦克，德军损失约200辆。德军无法继续推进。',
        details:['7月5日南线德军进攻','7月12日普罗霍罗夫卡坦克战（1200辆）','7月13日希特勒下令停止"堡垒"行动'],
        result:'德军装甲力量耗尽，无法继续进攻',
        casualties:{red:'约5万+800辆坦克',blue:'约3万+400辆坦克'} },
      { id:'counter', title:'苏军全面反攻', date:'7月12日—8月23日',
        subTitle:'解放奥廖尔和哈尔科夫',
        summary:'7月12日"库图佐夫"行动。8月5日解放奥廖尔（莫斯科首次鸣放礼炮）。8月3日"鲁缅采夫"行动。8月23日解放哈尔科夫。库尔斯克战役结束，德军彻底丧失东线主动权。',
        details:['7月12日"库图佐夫"行动','8月5日解放奥廖尔','8月3日"鲁缅采夫"行动','8月23日解放哈尔科夫'],
        result:'德军东线最后一次进攻彻底失败，苏军再未丢失主动权',
        casualties:{red:'约86万（含反攻）',blue:'约50万+1500辆坦克'} }
    ],

    timeline: [
      { date:'1943-04-15', title:'希特勒签署"堡垒"命令', description:'德军计划消除库尔斯克突出部', type:'milestone' },
      { date:'1943-07-05', title:'"堡垒"行动开始', description:'苏军提前炮火反准备', type:'battle' },
      { date:'1943-07-12', title:'普罗霍罗夫卡坦克战', description:'人类史上最大坦克战', type:'battle' },
      { date:'1943-07-12', title:'"库图佐夫"行动', description:'苏军反攻奥廖尔', type:'milestone' },
      { date:'1943-08-23', title:'解放哈尔科夫', description:'库尔斯克战役结束', type:'milestone' }
    ],

    relations: { people: ['zhukov','manstein','rokkossovsky','vatutin'], techs: ['t34','tiger','panther','fw190'], follows: ['stalingrad'] }
  },

  // ============================================================
  //  六、人物
  // ============================================================
  zhukov: {
    type: 'person', id: 'zhukov',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/Marshal_Zhukov_%28cropped%29.jpg',
   name: '格奥尔吉·朱可夫',
    nameEn: 'Georgy Zhukov',
    lifetime: '1896-1974',
    role: '苏联元帅',
    summary: '苏德战争期间最杰出的苏军统帅。先后指挥莫斯科、斯大林格勒、库尔斯克、白俄罗斯、柏林等决定性战役。1945年5月8日代表苏联签署德国投降书。以意志坚定、战术果断著称。',
    biography: '生于卡卢加省贫农家庭，1915年入伍参加一战。1939年诺门罕战役击败日军。1941年1月出任总参谋长。苏德战争初期指挥列宁格勒和莫斯科保卫战。1942年与华西列夫斯基制定天王星计划。1944年指挥巴格拉季昂行动。1945年指挥白俄罗斯第一方面军攻占柏林。四次苏联英雄。',
    relations: { participatedIn: ['moscow','stalingrad','kursk'] }
  },

  manstein: {
    type: 'person', id: 'manstein',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/c/c6/Bundesarchiv_Bild_146-1970-073-30%2C_Erich_von_Manstein.jpg',
   name: '埃里希·冯·曼施坦因',
    nameEn: 'Erich von Manstein',
    lifetime: '1887-1973',
    role: '德国陆军元帅',
    summary: '二战德国最杰出的战略家之一。1940年提出"镰刀计划"穿越阿登山脉。1941-42年攻克塞瓦斯托波尔。1943年2-3月成功实施哈尔科夫反击战——其军事生涯的巅峰。库尔斯克战役后因战略分歧被解职。著《失去的胜利》。',
    biography: '出身普鲁士军官世家。1940年提出阿登突破的"镰刀计划"。1941年任第11集团军司令，攻克克里米亚。1942年指挥"冬季风暴"救援斯大林格勒未果。1943年2月以劣势兵力在哈尔科夫打出成功的反攻。1944年3月因与希特勒分歧被解职。战后被英国判18年徒刑，1953年获释。',
    relations: { participatedIn: ['stalingrad','kursk'] }
  },

  paulus: {
    type: 'person', id: 'paulus',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Bundesarchiv_Bild_183-W1107-508%2C_Friedrich_Paulus.jpg',
   name: '弗里德里希·保卢斯',
    nameEn: 'Friedrich Paulus',
    lifetime: '1890-1957',
    role: '德国陆军元帅',
    summary: '1942年1月任第6集团军司令。在斯大林格勒被合围后遵从希特勒"坚守"命令，未在尚有突围能力时行动。1943年1月31日投降——成为德国第一位向敌军投降的元帅。',
    biography: '生于黑森州，早期在参谋岗位表现突出。参与"巴巴罗萨"计划制定。1942年1月任第6集团军司令。斯大林格勒巷战后被合围，希特勒晋升其为元帅但保卢斯选择投降。被俘后参加"自由德国"组织。战后在纽伦堡出庭作证。',
    relations: { participatedIn: ['stalingrad'] }
  },

  chuikov: {
    type: 'person', id: 'chuikov',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/9/92/Vasily_Chuikov_1945.jpg',
   name: '瓦西里·崔可夫',
    nameEn: 'Vasily Chuikov',
    lifetime: '1900-1982',
    role: '苏联元帅',
    summary: '斯大林格勒战役期间指挥第62集团军。以"伏尔加河对岸就是祖国"激励士气，创造"近战战术"使德军优势无法发挥。后指挥第8近卫集团军攻入柏林。',
    biography: '生于莫斯科附近农民家庭。1918年加入红军。1938年在中国任军事顾问。1942年9月接任第62集团军司令，在斯大林格勒坚守所有关键阵地。1945年指挥第8近卫集团军攻占柏林市中心。',
    relations: { participatedIn: ['stalingrad'] }
  },

  guderian: {
    type: 'person', id: 'guderian',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/f/f7/Bundesarchiv_Bild_101I-139-1112-17%2C_Heinz_Guderian.jpg',
   name: '海因茨·古德里安',
    nameEn: 'Heinz Guderian',
    lifetime: '1888-1954',
    role: '德国陆军大将，装甲兵总监',
    summary: '德国"闪电战"理论的创建者和实践者。1939年波兰战役指挥第19装甲军，1940年法国战役穿越阿登山脉。1941年莫斯科战役指挥第2装甲集群，因撤退被解职。1943年出任装甲兵总监重整装甲部队。1944年任陆军总参谋长。战后著《一个士兵的回忆》。',
    biography: '古德里安生于东普鲁士军人家庭。1937年著《注意——装甲兵！》，系统阐述装甲集群理论。波兰战役首次实战检验。法国战役中经阿登山脉高速推进的"镰刀计划"由曼施坦因提出，古德里安以惊人速度推进至英吉利海峡。1941年莫斯科战役被解职。1943年希特勒召回重整装甲部队。1944年7月任陆军总参谋长，多次反对希特勒的"固守"命令，1945年3月被解职。',
    relations: { participatedIn: ['moscow'] }
  },

  rokkossovsky: {
    type: 'person', id: 'rokkossovsky',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/Konstantin_Rokossovsky_%28cropped%29.jpg',
   name: '康斯坦丁·罗科索夫斯基',
    nameEn: 'Konstantin Rokossovsky',
    lifetime: '1896-1968',
    role: '苏联元帅',
    summary: '苏德战争中最优秀的方面军司令之一。1941年莫斯科战役中指挥第16集团军英勇防御。1942年斯大林格勒战役指挥顿河方面军，参与天王星计划和"指环"行动。1944年指挥白俄罗斯第一方面军实施"巴格拉季昂"行动。1945年指挥白俄罗斯第二方面军进攻东普鲁士。',
    biography: '出生于波兰华沙。1914年加入俄军。1937年大清洗中被捕入狱近三年。1941年获释后立即投入战斗。1942年斯大林格勒战役中与朱可夫合作。1944年其"巴格拉季昂"行动堪称二战中最成功的围歼战之一。战后任波兰国防部长。',
    relations: { participatedIn: ['stalingrad','kursk'] }
  },

  vatutin: {
    type: 'person', id: 'vatutin',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/e/ea/Nikolay_Vatutin.jpg',
   name: '尼古拉·瓦图京',
    nameEn: 'Nikolai Vatutin',
    lifetime: '1901-1944',
    role: '苏联大将',
    summary: '苏德战争期间最有才华的方面军司令之一。1942年11月指挥西南方面军实施天王星行动的北翼攻势。1943年库尔斯克战役指挥沃罗涅日方面军防守南线。1943年解放基辅。1944年2月在战斗中负伤后因败血症去世。',
    biography: '瓦图京生于库尔斯克省农民家庭。1938年任基辅军区参谋长。苏德战争爆发后在西北方向作战。1942年任西南方面军司令，成功突入德军纵深完成合围。1943年调任沃罗涅日方面军。1944年2月在检查部队时被乌克兰民族主义武装伏击受伤，2周后因败血症去世，年仅43岁。',
    relations: { participatedIn: ['stalingrad','kursk'] }
  },
  t34: {
    type: 'tech', id: 't34',
    name: 'T-34中型坦克',
    category: '装甲战斗车辆',
    era: '第二次世界大战',
    summary: '二战最著名的中型坦克之一。倾斜装甲、宽履带、柴油发动机的设计使其在综合性能上优于多数对手。最大优势是可生产性——月产超1000辆，总产超84000辆。',
    description: '1940年由哈尔科夫机车厂（科什金设计）定型。T-34/76（76.2mm炮）和T-34/85（85mm炮）两种主力型号。倾斜装甲（正面45mm/60°）使1941年德军坦克难以贯穿。宽履带在泥雪地通过性极好。生产转移至乌拉尔后产量惊人。',
    counterTo: ['tiger'],
    relations: { appliedIn: ['moscow','stalingrad','kursk'] }
  },

  tiger: {
    type: 'tech', id: 'tiger',
    name: '虎式重型坦克',
    category: '装甲战斗车辆',
    era: '第二次世界大战',
    summary: '二战中最令人生畏的重型坦克。88mm火炮可在2000米外击穿任何盟军坦克。正面装甲100mm。但超重（57吨）、机械故障多、产量仅1347辆。防御性武器的最佳体现。',
    description: '亨舍尔公司生产，1942年8月首次参战。88mm KwK 36 L/56火炮源自88mm高射炮。正面100mm侧后80mm装甲。缺点：油耗极高、机动性差、生产慢。库尔斯克战役中表现突出但数量太少无法改变战局。对付虎式最有效的是从侧面攻击或使用空中力量。',
    counterTo: ['t34', 'sherman'],
    relations: { appliedIn: ['kursk','stalingrad'] }
  },

  panther: {
    type: 'tech', id: 'panther',
    name: '豹式中型坦克',
    category: '装甲战斗车辆',
    era: '第二次世界大战',
    summary: '德国为应对T-34研制的"T-34杀手"。倾斜装甲（80mm/55°）和长身管75mm炮使其火力装甲超越T-34/76。首次参战在库尔斯克（200辆），但机械故障严重。后期型号解决可靠性问题后被认为是二战综合最佳中型坦克，总产约6000辆。',
    evolvedFrom: ['t34'],
    relations: { appliedIn: ['kursk'] }
  },

  katyusha: {
    type: 'tech', id: 'katyusha',
    name: '喀秋莎火箭炮',
    category: '火炮',
    era: '第二次世界大战',
    summary: 'BM-13型车载火箭炮。一次齐射16枚132mm火箭弹仅需7-10秒。瞬间火力密度极高，以其呼啸声和毁灭性火力闻名。莫斯科战役首次大规模使用。德军对其极度恐惧。',
    relations: { appliedIn: ['moscow','stalingrad','kursk'] }
  },

  stuka: {
    type: 'tech', id: 'stuka',
    name: 'Ju-87"斯图卡"俯冲轰炸机',
    category: '军用飞机',
    era: '第二次世界大战',
    summary: '闪电战的象征。俯冲时发出刺耳啸叫以恐吓地面人员。在不列颠战役中暴露速度慢的弱点。后期G型加装37mm炮成为反坦克攻击机，在库尔斯克取得突出战果。',
    relations: { appliedIn: ['stalingrad','kursk'] }
  },

  bf109: {
    type: 'tech', id: 'bf109',
    name: 'Bf-109战斗机',
    category: '军用飞机',
    era: '第二次世界大战',
    summary: '德国空军标准单座战斗机，历史上产量最大的战斗机之一（约34000架）。从波兰战役战斗到柏林陷落。通过不断改进各型保持竞争力。',
    counterTo: ['spitfire'],
    relations: { appliedIn: ['moscow','stalingrad','kursk'] }
  },

  fw190: {
    type: 'tech', id: 'fw190',
    name: 'Fw-190"百舌鸟"战斗机',
    category: '军用飞机',
    era: '第二次世界大战',
    summary: '1941年出现的性能优于Bf-109的新型战斗机。火力猛、装甲厚、坚固耐用。在库尔斯克与Bf-109共同对抗苏军新式战斗机。总产超20000架。',
    evolvedFrom: ['bf109'],
    counterTo: ['mustang'],
    relations: { appliedIn: ['kursk'] }
  },

  // ============================================================
  //  八、专题
  // ============================================================
  easternFront: {
    type: 'topic', id: 'easternFront',
    name: '苏德战场（东线）',
    era: '1941—1945',
    summary: '二战中规模最大、最惨烈的陆战战场。1941年6月22日"巴巴罗萨"行动开始，1945年5月柏林陷落结束。东线的规模和残酷程度远超西线，是二战的决定性战场。',
    description: '1941年6月22日德军约300万兵力三路入侵苏联。初期取得巨大战果，但在莫斯科城下遭遇第一次重大失败。1942年德军在南线发动"蓝色方案"，在斯大林格勒遭遇转折性失败。1943年库尔斯克战役后德军彻底丧失主动权。1944年苏军十次"斯大林突击"收复全部失地。1945年4月苏军攻占柏林。东线四年共损失超1000万人。',
    relations: { wars: ['moscow','stalingrad','kursk'], people: ['zhukov','manstein','paulus'] }
  },

  // ============================================================
  //  保留扩展位置
  //  添加新实体的模板:
  //
  //  newEntityId: {
  //    type: 'war' | 'person' | 'tech' | 'topic' | 'dynasty',
  //    id: 'newEntityId',
  //    name: '...',
  //    relations: { ... }
  //  }
  // ============================================================
  //  待添加:
  //  - 古罗马 (dynasty)
  //  - 蒙古帝国 (dynasty)
  //  - 拿破仑战争 (war)
  //  - 太平洋战争 (war)
  //  - 一战 (war)
  //  - 亚历山大大帝 (person)
  //  - 凯撒 (person)
  //  - 拿破仑 (person)
  //  =====================

  // ============================================================
  //  九、诺曼底登陆 (D-Day)
  // ============================================================
  normandy: {
    type: 'war', id: 'normandy',
    name: '诺曼底登陆',
    nameEn: 'D-Day / Operation Overlord',
    era: '第二次世界大战 · 西线',
    front: 'western',
    dateRange: '1944年6月6日 — 8月25日',
    summary: '诺曼底登陆是二战中规模最大的两栖登陆作战。1944年6月6日（D-Day），盟军在诺曼底海滩登陆，开辟了欧洲西线第二战场。至8月25日解放巴黎，德军在西线彻底崩溃。此役是二战欧洲战场的决定性战役之一。',

    belligerents: {
      red: {
        name:'盟军（美国、英国、加拿大等）', shortName:'盟军',
        commander:{
          name:'艾森豪威尔（盟军最高统帅）',
          deputy:'蒙哥马利（地面部队总指挥）',
          formations:'第21集团军群：英第2集团军、美第1集团军、加第1集团军',
          navy:'拉姆齐（海军总司令）',
          air:'利马洛里（空军总司令）',
          remark:'人类历史上规模最大的两栖作战，投入约7000艘舰艇、11000架飞机。'
        },
        strength:[
          {label:'D-Day兵力',value:'约15.6万人',detail:'登陆当天5个师：美1/4步兵师、美82/101空降师、英第50步兵师、加第3步兵师'},
          {label:'总兵力（7月底）',value:'约150万人',detail:'累计登陆超过150万美军和约50万英加部队'},
          {label:'海军',value:'约7000艘',detail:'含138艘主力战舰、约4100艘登陆艇、约1800艘辅助船'},
          {label:'飞机',value:'约11000架',detail:'含战斗机、轰炸机、运输机、滑翔机。盟军取得绝对制空权'},
          {label:'物资',value:'约200万吨',detail:'包括弹药、燃料、工程机械、医疗用品等'}
        ]
      },
      blue: {
        name:'德国国防军', shortName:'德军',
        commander:{
          name:'希特勒（最高统帅）',
          frontline:'伦德施泰特（西线总司令）、隆美尔（B集团军群司令）',
          formations:'第7集团军（诺曼底）、第15集团军（加来）',
          remark:'隆美尔主张将装甲师部署在滩头，伦德施泰特主张纵深部署。希特勒将装甲师控制在自己手中。隆美尔在D-Day当天不在前线——回德国为妻子过生日。'
        },
        strength:[
          {label:'诺曼底兵力',value:'约17万人',detail:'D-Day当天诺曼底地区仅有约6个师，主力第15集团军被钉在加来'},
          {label:'装甲师',value:'约10个（但分散部署）',detail:'党卫军第12"希特勒青年团"装甲师、第21装甲师、装甲教导师等'},
          {label:'飞机',value:'约400架',detail:'西线德国空军总数不足盟军零头'},
          {label:'海军',value:'极少',detail:'德国海军主力已调往挪威和波罗的海'},
          {label:'最大困境',value:'两线作战',detail:'东线苏军同期发起巴格拉季昂行动，德军被迫两线应战'}
        ]
      }
    },

    phases: [
      { id:'preparation', title:'战前准备', date:'1943年8月 — 1944年6月5日',
        subTitle:'史上最复杂的军事策划',
        summary:'诺曼底登陆代号"霸王行动"（Overlord），由盟军最高统帅艾森豪威尔指挥。盟军进行了大量的欺骗行动（"卫士"计划），使德军相信主攻方向在加来。同时为登陆准备了大量专用装备：人工港（Mulberry）、两栖坦克（DD Tank）、扫雷坦克等。',
        details:[
          '1943年8月魁北克会议正式确定"霸王行动"',
          '盟军选择诺曼底而非加来——虽然加来更近且滩头更好，但德军防御也最强',
          '"卫士"行动（Operation Fortitude）：虚构了一个"美第1集团军群"（巴顿指挥），"驻"在多佛对面，让德军相信主力将从加来登陆',
          'D-Day原定6月5日，因天气恶劣推迟24小时',
          '6月5日晚：盟军空降兵（美82/101空降师、英第6空降师）在夜幕中空降诺曼底后方'
        ],
        result:'欺骗行动成功：D-Day两周后德军仍认为诺曼底只是佯攻，真正的主力将在加来登陆——隆美尔后来称"这是战争中最重大的情报失误"' },
      { id:'dday', title:'D-Day — 登陆日', date:'1944年6月6日',
        subTitle:'人类史上最大规模的两栖登陆',
        summary:'6月6日清晨，盟军5个师从5个海滩登陆。美军在犹他海滩（Utah）和奥马哈海滩（Omaha），英军在黄金海滩（Gold）和剑海滩（Sword），加军在朱诺海滩（Juno）。奥马哈海滩战斗最为惨烈——美军第1步兵师在这一天伤亡约2000人。至日落，约15.6万盟军登上诺曼底。',
        details:[
          '0:00-3:00 盟军空降兵在诺曼底后方降落，占领关键桥梁和道路',
          '5:30 盟军海军开始炮火准备',
          '6:30 美军在犹他海滩和奥马哈海滩登陆',
          '7:30 英加军在黄金、朱诺、剑海滩登陆',
          '奥马哈海滩：因天气和侦察失误，先头部队遭遇德第352步兵师，损失惨重。美军第1师第16步兵团第一批登陆后半数伤亡',
          '德军指挥官隆美尔当天不在前线——他在德国乌尔姆为妻子过生日',
          '至日落：犹他滩21000人登陆（损失197人），奥马哈滩34000人登陆（损失约2000人）',
          '盟军未能在D-Day当天攻占卡昂（预期目标），但成功建立了滩头阵地'
        ],
        result:'盟军成功建立了从卡朗坦到乌伊斯特勒昂的滩头阵地。虽未达到全部当日目标，但站稳了脚跟。德军因加来方向的假象而未能及时调集预备队反击。',
        casualties:{red:'约10000人（含阵亡1974人）',blue:'约4000-9000人（含被俘）'} },
      { id:'breakout', title:'突破与解放巴黎', date:'6月7日 — 8月25日',
        subTitle:'眼镜蛇行动→法莱斯口袋→巴黎解放',
        summary:'D-Day后盟军花了约7周时间巩固滩头、攻占卡昂和圣洛。7月25日美军发起"眼镜蛇"行动突破德军西线。8月中旬法莱斯合围几乎全歼德军B集团军群残部。8月25日法国第2装甲师解放巴黎。',
        details:[
          '6月7日-7月底：盟军与德军在树篱地形展开苦战。英军反复争夺卡昂城',
          '7月25日：美军"眼镜蛇"行动——在圣洛以西实施地毯式轰炸后突破',
          '8月1日：巴顿第3集团军投入突破口，横扫布列塔尼',
          '8月12-21日：法莱斯口袋——盟军合围约10万德军，虽未能完全封闭但歼灭了德军西线装甲主力',
          '8月15日：盟军在法国南部发起"龙骑兵"行动（登陆），德军全线崩溃',
          '8月25日：法国第2装甲师（勒克莱尔）解放巴黎。德军肖尔蒂茨未执行希特勒"炸毁巴黎"命令'
        ],
        result:'德军在西线损失约50万人。几乎全部装甲师被歼。盟军兵临德国西部边境。西线德军已无力阻止盟军向德国本土推进。',
        casualties:{red:'约20万人',blue:'约50万人（含战俘）'} }
    ],

    timeline: [
      { date:'1943-08-19', title:'魁北克会议确定"霸王行动"', description:'罗斯福和丘吉尔批准诺曼底登陆计划', type:'milestone' },
      { date:'1944-06-05', title:'空降兵出发', description:'盟军空降师在夜幕中飞越英吉利海峡', type:'milestone' },
      { date:'1944-06-06', title:'D-Day诺曼底登陆', description:'5个师在5个海滩登陆，15.6万人上岸', type:'battle' },
      { date:'1944-06-07', title:'卡昂之战开始', description:'英军与德军在卡昂方向苦战', type:'battle' },
      { date:'1944-07-25', title:'"眼镜蛇"行动', description:'美军突破德军西线', type:'battle' },
      { date:'1944-08-21', title:'法莱斯口袋', description:'合围歼灭德军B集团军群大部', type:'battle' },
      { date:'1944-08-25', title:'巴黎解放', description:'德军守将肖尔蒂茨投降', type:'milestone' }
    ],

    relations: { people: ['hitler','stalin'], techs: ['t34'] }
  },

  // ============================================================
  //  十、 人物补充
  // ============================================================
  hitler: {
    type: 'person', id: 'hitler',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/c/c0/Bundesarchiv_Bild_183-S33882%2C_Adolf_Hitler_retouched.jpg',
   name: '阿道夫·希特勒',
    nameEn: 'Adolf Hitler',
    lifetime: '1889-1945',
    role: '德国元首，纳粹党领袖',
    summary: '第二次世界大战的发动者之一。1933年出任德国总理，建立纳粹独裁政权。1939年入侵波兰引发二战。在战争中的战略决策——特别是东线固守命令——对战争进程产生了决定性的影响。1945年4月30日在柏林自杀。',
    biography: '希特勒生于奥地利布劳瑙。一战期间在巴伐利亚步兵团服役。1923年发动啤酒馆政变失败，在狱中写《我的奋斗》。1933年出任总理。其军事决策风格：直觉主导、不信任职业军官、坚持固守。莫斯科战役后自兼陆军总司令。斯大林格勒拒绝保卢斯突围。诺曼底登陆时坚信加来才是主攻方向。1945年4月30日在柏林地堡中自杀。',
    relations: { participatedIn: ['normandy','stalingrad','moscow'] }
  },

  stalin: {
    type: 'person', id: 'stalin',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Stalin_%28cropped%29.jpg',
   name: '约瑟夫·斯大林',
    nameEn: 'Joseph Stalin',
    lifetime: '1878-1953',
    role: '苏联最高领导人，苏联大元帅',
    summary: '二战期间苏联的最高决策者。作为国防委员会主席和最高统帅部主席，领导苏联进行了卫国战争。在战争初期苏军溃败时稳定了局势，支持朱可夫等将领的正确决策，最终带领苏联取得了胜利。',
    biography: '斯大林生于格鲁吉亚哥里。早年参加革命活动，1924年列宁去世后逐步巩固权力。1930年代大清洗严重削弱了红军军官团。1941年6月22日德军入侵后一度崩溃，但很快恢复。在战争中表现出现实主义的一面——支持朱可夫放弃基辅的建议、在莫斯科城下决定调西伯利亚援军、接受天王星计划。作为盟国"三巨头"之一，在德黑兰和雅尔塔会议上塑造了战后世界格局。',
    relations: { participatedIn: ['moscow','stalingrad','kursk','normandy'] }
  },

  // ============================================================
  //  十一、西线专题
  // ============================================================
  westernFront: {
    type: 'topic', id: 'westernFront',
    name: '西线战场',
    era: '1940—1945',
    summary: '二战西线从1940年法国战役开始，经历了不列颠之战、大西洋战役、诺曼底登陆、解放西欧四个阶段。1945年5月8日德国无条件投降。',
    description: '1940年5月德军穿越阿登山脉，6月法国投降。1940年8月至1941年5月不列颠之战阻止了德军入侵英国。大西洋战役（1941-1945）是盟军保障海上生命线的关键。1944年6月诺曼底登陆开辟第二战场。1944年8月解放巴黎。1945年3月渡过莱茵河。5月德国投降。',
    relations: { wars: ['normandy'], people: ['hitler','stalin'] }
  },

  // ============================================================
  //  十二、红军长征 (1934-1936)
  // ============================================================
  longMarch: {
    type: 'topic', id: 'longMarch',
    name: '红军长征',
    era: '1934年 — 1936年',
    summary: '红军长征是中国工农红军从中央苏区向陕甘苏区的战略转移。中央红军（红一方面军）行程二万五千里，历时368天，转战11个省，最终于1935年10月到达陕北。1936年10月红一、二、四方面军在甘肃会宁会师，长征结束。长征是"宣言书、宣传队、播种机"。',
    description: '1934年10月，中央红军因第五次反"围剿"失败，被迫从江西瑞金出发长征。初期在"左"倾领导指挥下损失惨重，湘江战役后从8万人锐减至3万。1935年1月遵义会议确立毛泽东的领导地位后，红军在毛泽东指挥下四渡赤水、巧渡金沙江、强渡大渡河，彻底甩开国民党军追兵。此后翻越雪山、穿过草地，克服了人类难以想象的困难。1935年10月到达陕北吴起镇。1936年10月红一、二、四方面军在甘肃会宁会师，长征胜利结束。在此期间，先后有红四方面军、红二方面军、红二十五军等也进行了长征。',
    timeline: [
      { date:'1934-10-16', title:'中央红军长征出发', description:'从江西瑞金、于都出发，开始长征', type:'milestone' },
      { date:'1934-11-27', title:'湘江战役', description:'突破国民党第四道封锁线，损失惨重，从8万余人减至3万余人', type:'war' },
      { date:'1934-12-12', title:'通道转兵', description:'毛泽东力主放弃北上湘西、改向贵州进军', type:'milestone' },
      { date:'1935-01-15', title:'遵义会议', description:'纠正"左"倾军事路线，确立毛泽东在红军和党中央的领导地位', type:'milestone' },
      { date:'1935-01-29', title:'四渡赤水', description:'毛泽东指挥红军四次渡过赤水河，跳出40万大军包围圈', type:'war' },
      { date:'1935-05-09', title:'巧渡金沙江', description:'红军在皎平渡用7条小船7昼夜全部渡江，跳出了国民党军合围圈', type:'crossing' },
      { date:'1935-05-25', title:'强渡大渡河', description:'红一团的17名勇士在安顺场强渡大渡河', type:'war' },
      { date:'1935-05-29', title:'飞夺泸定桥', description:'红四团的22名突击队攀踏铁索链夺取泸定桥', type:'war' },
      { date:'1935-06-18', title:'懋功会师', description:'中央红军与红四方面军在四川懋功会师', type:'milestone' },
      { date:'1935-08-21', title:'穿越草地', description:'红军进入松潘草地，历时7天6夜，气候恶劣、沼泽遍地、缺粮', type:'milestone' },
      { date:'1935-10-19', title:'到达陕北吴起镇', description:'中央红军结束长征，与陕北红军会师', type:'milestone' },
      { date:'1936-10-22', title:'三大主力会师', description:'红一、红二、红四方面军在甘肃会宁、静宁会师，长征胜利结束', type:'milestone' }
    ],
    relations: {
      wars: ['chishui','xiangjiang','jinshajiang','dadubei','lazikou'],
      people: ['mao','zhouenlai','pengdehuai','linbiao','liubocheng']
    }
  },

  // --- 长征战役 ---

  xiangjiang: {
    type: 'war', id: 'xiangjiang',
    name: '湘江战役',
    era: '红军长征',
    front: 'chinese',
    dateRange: '1934年11月27日 — 12月1日',
    summary: '湘江战役是中央红军长征出发以来最惨烈的战役。红军在突破国民党第四道封锁线时遭遇优势兵力夹击，虽突破湘江但损失极为惨重——从8万余人锐减至3万余人。此役彻底暴露了"左"倾军事路线的错误，为遵义会议的召开铺平了道路。',

    belligerents: {
      red: { name:'中央红军（红一方面军）', shortName:'红军',
        commander:{ name:'博古（总负责）、李德（军事顾问）', frontline:'周恩来（军委副主席）、朱德（总司令）', army:'红一军团（林彪）、红三军团（彭德怀）、红五/八/九军团' },
        strength:[
          {label:'出发时兵力',value:'约8.6万人',detail:'一军团1.98万、三军团1.78万、五军团1.21万、八军团1.09万、九军团1.15万、军委纵队约1.4万'},
          {label:'武器',value:'极度短缺',detail:'弹药匮乏，每枪平均不足20发子弹'},
          {label:'负担',value:'行动迟缓',detail:'携带大量物资器材，骡马数千匹，行动速度极慢'}
        ]
      },
      blue: { name:'国民党军', shortName:'国民党军',
        commander:{ name:'蒋介石', frontline:'何键（追剿总司令）、薛岳（中央军）' },
        strength:[
          {label:'总兵力',value:'约25万人',detail:'中央军16个师、湘军7个师、桂军5个师、粤军4个师'},
          {label:'部署',value:'前堵后追',detail:'何键在湘江以东布防第四道封锁线，薛岳中央军从后追击，桂军从南侧进攻'},
          {label:'空军',value:'拥有制空权',detail:'每日出动飞机侦察轰炸'}
        ]
      }
    },

    phases: [
      { id:'breakthrough', title:'湘江突破', date:'11月27日—12月1日',
        subTitle:'血战五昼夜，代价空前惨重',
        summary:'11月27日，红军先头部队突破湘江并控制了四大渡口。但军委纵队携带大量物资行动十分缓慢，两天后才到达湘江边，丧失了宝贵的渡江时间。国民党军趁机完成合围，红军各军团为掩护军委纵队渡江付出了极其惨重的代价。',
        details:[
          '11月27日：红一军团第2师抢占界首、屏山渡等渡口，红三军团第4师抢占了光华铺',
          '11月28日：国民党军开始向红军各渡口阵地猛烈进攻。红一军团在脚山铺、红三军团在新圩和光华铺展开激战',
          '11月29日：态势急剧恶化。桂军和湘军从两侧夹击，红军各阻击阵地遭受重大伤亡',
          '11月30日：军委纵队终于开始渡江。红一军团司令部遭炮击，伤亡惨重。红五军团第34师被截断在湘江以东',
          '12月1日：最后一批红军渡过湘江。防守阵地的大部分红军被敌截断、打散或被歼',
          '红八军团约1万人仅剩约1000人，建制基本被打散；红五军团第34师全体将士几乎全部阵亡，师长陈树湘被俘后自尽'
        ],
        result:'红军突破湘江、通过第四道封锁线，但付出了伤亡和减员约5万余人的惨重代价。全军从出发时的8.6万人锐减至约3万人。',
        casualties:{red:'约5万人（伤亡、失踪、被俘）',blue:'约1.5万人'} }
    ],

    timeline: [
      { date:'1934-11-25', title:'中革军委下达突破湘江命令', description:'红军从全州至兴安间突破国民党第四道封锁线', type:'milestone' },
      { date:'1934-11-27', title:'红军抢占湘江渡口', description:'先头部队控制界首、屏山渡等四大渡口', type:'battle' },
      { date:'1934-11-28', title:'湘江阻击战开始', description:'各路国民党军向湘江渡口猛烈进攻', type:'battle' },
      { date:'1934-12-01', title:'湘江战役结束', description:'红军伤亡过半，从8.6万减至3万', type:'milestone' }
    ],

    relations: { belongs: ['longMarch'], people: ['mao','pengdehuai','linbiao'] }
  },

  jinshajiang: {
    type: 'war', id: 'jinshajiang',
    name: '巧渡金沙江',
    era: '红军长征',
    front: 'chinese',
    dateRange: '1935年5月3日 — 5月9日',
    summary: '四渡赤水之后，红军在毛泽东指挥下直插云南。5月初在皎平渡用7条小船，经过7天7夜将所有部队全部渡过金沙江。此役彻底摆脱了国民党几十万追兵，取得了战略转移中具有决定意义的胜利。',

    belligerents: {
      red: { name:'中央红军', shortName:'红军',
        commander:{ name:'毛泽东（三人军事指挥小组）', frontline:'刘伯承（总参谋长、渡江司令）、朱德（总司令）' },
        strength:[{label:'兵力',value:'约2万余人',detail:'一军团、三军团、五军团、军委纵队'}]
      },
      blue: { name:'国民党军', shortName:'国民党军',
        commander:{ name:'蒋介石', frontline:'薛岳（追剿军前敌总指挥）' },
        strength:[{label:'兵力',value:'约10余万',detail:'中央军吴奇伟、周浑元纵队，滇军龙云部'}]
      }
    },

    phases: [
      { id:'deception', title:'调虎离山', date:'4月中下旬',
        subTitle:'威逼贵阳调出滇军',
        summary:'4月初红军威逼贵阳，正在贵阳督战的蒋介石急调滇军孙渡纵队"救驾"。这一招正中毛泽东下怀——云南空虚，红军旋即西进直扑云南。',
        details:[
          '4月2日红军前锋逼近贵阳，蒋介石急调滇军孙渡纵队驰援',
          '滇军东调后，云南兵力空虚',
          '红军直插滇中，占领寻甸、嵩明，前锋直逼昆明',
          '滇军龙云急调各地民团守昆明，金沙江防线空虚'
        ],
        result:'成功调动滇军，为巧渡金沙江创造了条件' },
      { id:'crossing', title:'巧渡金沙江', date:'5月3日—9日',
        subTitle:'7条小船7昼夜，两万大军渡江',
        summary:'军委纵队干部团在刘伯承指挥下，以急行军速度抢占了皎平渡口，缴获了仅有的两只船。随后又找到5条船。从5月3日至9日，红军用这7条小船昼夜不停地摆渡，全部安全渡过金沙江。',
        details:[
          '5月1日：红一军团攻占武定、禄劝，兵临昆明',
          '5月2日：军委纵队干部团（团长陈赓）以急行军直扑皎平渡',
          '5月3日：干部团抢占皎平渡，控制渡口两岸',
          '5月3-9日：7条小船昼夜不停地摆渡，每人每次仅能坐30人',
          '红五军团在石板河阻击追兵，掩护全军渡江',
          '5月9日：最后一支红军部队（五军团）渡过金沙江',
          '薛岳追兵赶到江边时，红军已全部过江，只剩被烧毁的木船'
        ],
        result:'红军全部渡过金沙江后，毁船封江。国民党几十万追兵被抛在金沙江以南。这是长征中决定性的胜利之一。',
        casualties:{red:'极微',blue:'无（追兵被阻）'} }
    ],

    timeline: [
      { date:'1935-04-02', title:'威逼贵阳', description:'前锋逼近贵阳，调出滇军', type:'milestone' },
      { date:'1935-05-03', title:'抢占皎平渡', description:'干部团抢占金沙江皎平渡口', type:'battle' },
      { date:'1935-05-09', title:'全军渡江完毕', description:'2万余人全部渡过金沙江，甩掉追兵', type:'milestone' }
    ],

    relations: { belongs: ['longMarch'], follows: ['chishui'], people: ['mao','liubocheng'] }
  },

  dadubei: {
    type: 'war', id: 'dadubei',
    name: '强渡大渡河 / 飞夺泸定桥',
    era: '红军长征',
    front: 'chinese',
    dateRange: '1935年5月25日 — 5月29日',
    summary: '红军渡过金沙江后，蒋介石调集重兵在大渡河沿岸布防，企图让红军成为"第二个石达开"。1935年5月25日，红一团的17名勇士在安顺场强渡大渡河成功。但因船只不足，红军决定分两路夹河而上夺取泸定桥。5月29日，红四团的22名突击队攀踏着13根铁索链飞夺泸定桥，打开了北上通路。',

    belligerents: {
      red: { name:'中央红军（红一方面军）', shortName:'红军',
        commander:{ name:'毛泽东、周恩来、朱德', frontline:'刘伯承（先遣司令）、聂荣臻（政委）', army:'红一军团（林彪）：红一团（杨得志→安顺场强渡）、红四团（王开湘、杨成武→飞夺泸定桥）' },
        strength:[{label:'总兵力',value:'约2万人',detail:'红军主力尚在，但弹药短缺'}]
      },
      blue: { name:'国民党军及川军', shortName:'川军+中央军',
        commander:{ name:'蒋介石', frontline:'薛岳（中央军）、杨森（川军第20军）、刘文辉（川军第24军）' },
        strength:[{label:'总兵力',value:'约10万人',detail:'中央军薛岳部从南追击；川军杨森、刘文辉部沿大渡河布防'}]
      }
    },

    phases: [
      { id:'anshunchang', title:'安顺场强渡', date:'5月25日',
        subTitle:'17勇士率先强渡',
        summary:'5月25日，红一团团长杨得志指挥17名勇士，在机枪和迫击炮掩护下，从安顺场乘小船强渡大渡河，击溃对岸川军一个营，控制了滩头阵地。但安顺场船少水急，仅靠3条小船无法在限期内将全军渡过大渡河。',
        details:[
          '5月24日：刘伯承、聂荣臻率红一团（杨得志）夜袭安顺场，消灭守军两个连',
          '5月25日拂晓：红一团第1营第2连17名勇士在连长熊尚林率领下开始强渡',
          '在炮兵连长赵章成神炮手掩护下（仅剩4发炮弹，全部命中），17人成功渡河',
          '对岸川军一个营被击溃，红军占领滩头阵地',
          '但安顺场只有3条小船，其中一条还是破的，实际能用仅2条',
          '全军2万余人靠2条小船渡河需要一个月以上'
        ],
        result:'安顺场强渡成功，但船少水急无法运送全军。毛泽东和朱德决定：红一师和干部团在安顺场渡河后东进，主力沿大渡河西岸北上夺取泸定桥。',
        casualties:{red:'数人',blue:'川军一个营被击溃'} },
      { id:'ludingqiao', title:'飞夺泸定桥', date:'5月27日—29日',
        subTitle:'22名突击队铁索夺桥',
        summary:'红四团接到命令：两天内沿大渡河西岸行军240华里（120公里）夺取泸定桥。在倾盆大雨和崎岖山路上急行军，先后击溃三股川军阻击，于5月29日凌晨到达泸定桥西岸。此时桥上木板已被拆去大半，仅剩13根铁索和几块稀疏的木板。下午4时，红四团发动总攻——22名突击队攀踏铁索向对岸冲去。',
        details:[
          '5月27日拂晓：红四团从安顺场出发北上，第一天行军80里',
          '5月28日：军团命令红四团必须在29日夺下泸定桥。红四团在暴雨中急行军240里，沿途击溃川军三个团的阻击',
          '5月29日凌晨6时：红四团到达泸定桥西岸',
          '桥面木板已被川军拆去大半，只剩光溜溜的13根铁索——4根做扶手，9根做桥面',
          '团长王开湘和政委杨成武部署：第2连连长廖大珠率22名突击队爬铁索，第3连随后铺木板',
          '下午4时：总攻开始。22名勇士冒着对岸机枪火网攀爬铁索前进',
          '突击队冲到东岸桥头时，川军纵火烧桥亭，突击队员冲入火海中',
          '后续部队立即铺板跟进，红四团全部过桥，泸定桥被红军占领'
        ],
        result:'泸定桥的夺取使红军彻底摆脱了蒋介石"让朱毛做石达开第二"的企图。两路红军会合后全军安全通过大渡河。',
        casualties:{red:'伤亡约20余人（飞夺过程）',blue:'川军溃散'} }
    ],

    timeline: [
      { date:'1935-05-24', title:'夜袭安顺场', description:'消灭川军两个连，控制渡口', type:'battle' },
      { date:'1935-05-25', title:'17勇士强渡大渡河', description:'安顺场强渡成功', type:'battle' },
      { date:'1935-05-27', title:'红四团北进夺桥', description:'两天急行军240里', type:'milestone' },
      { date:'1935-05-29', title:'飞夺泸定桥', description:'22名突击队攀铁索夺桥成功', type:'battle' }
    ],

    relations: { belongs: ['longMarch'], follows: ['jinshajiang'], people: ['mao','linbiao','liubocheng'] }
  },

  // --- 长征人物 ---

  mao: {
    type: 'person', id: 'mao',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mao_Zedong_-_cropped.jpg',
   name: '毛泽东',
    nameEn: 'Mao Zedong',
    lifetime: '1893-1976',
    role: '中国共产党中央委员会主席，中国人民解放军创始人',
    summary: '伟大的无产阶级革命家、战略家和理论家。长征期间是中国共产党和红军的领导核心。遵义会议后进入三人军事指挥小组，指挥了四渡赤水、巧渡金沙江、飞夺泸定桥等关键战役，带领红军胜利到达陕北。新中国成立后担任中共中央主席、中央军委主席。',
    biography: '毛泽东生于湖南湘潭韶山。1921年参与创建中国共产党。1927年领导秋收起义，创建井冈山革命根据地。1931年当选中华苏维埃共和国主席。第五次反"围剿"失败后随中央红军长征。1935年1月遵义会议上被增选为中央政治局常委，确立领导地位。此后红军在毛泽东军事思想指导下从被动转为主动。长征胜利使毛泽东在党内的领导核心地位充分确立。',
    relations: {
      participatedIn: ['chishui','xiangjiang','jinshajiang','dadubei'],
      belongs: ['longMarch']
    }
  },

  zhouenlai: {
    type: 'person', id: 'zhouenlai',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/c/c4/Zhou_Enlai_in_1959.jpg',
   name: '周恩来',
    nameEn: 'Zhou Enlai',
    lifetime: '1898-1976',
    role: '中国共产党中央军事委员会副主席',
    summary: '长征期间担任中央革命军事委员会副主席、红军总政委兼第一方面军政委。遵义会议上支持毛泽东的正确主张。在长征中担负了极其繁重的组织工作——行军、渡河、后勤等全部由他统筹安排。以坚定的党性和卓越的组织能力，为长征胜利作出了不可替代的贡献。',
    biography: '周恩来生于江苏淮安。1927年领导南昌起义。1931年进入中央苏区，任苏区中央局书记。长征出发时任红军总政委。在湘江战役后深刻认识到"左"倾军事路线的严重危害，在遵义会议上坚决支持毛泽东。此后在三人军事指挥小组中负责组织指挥和后勤保障。西安事变后以中共首席代表身份推动抗日民族统一战线。',
    relations: { participatedIn: ['chishui','xiangjiang','jinshajiang','dadubei'], belongs: ['longMarch'] }
  },

  pengdehuai: {
    type: 'person', id: 'pengdehuai',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/7/79/Peng_Dehuai_-_1950.jpg',
   name: '彭德怀',
    nameEn: 'Peng Dehuai',
    lifetime: '1898-1974',
    role: '红军第三军团军团长',
    summary: '长征中指挥红三军团担任前锋和后卫的艰苦任务。湘江战役中红三军团在界首地区顽强阻击。遵义会议上支持毛泽东。在吴起镇战役中指挥消灭"马家军"骑兵追击，毛泽东赠诗"谁敢横刀立马，唯我彭大将军"。新中国建立后任国防部长。',
    biography: '彭德怀生于湖南湘潭。1928年领导平江起义上井冈山。长征中红三军团承担了极其繁重的作战任务——湘江战役中在光华铺和界首浴血奋战，掩护军委纵队渡江。遵义战役中红三军团主攻娄山关。红一方面军与红四方面军会师后坚决支持中央北上方针。新中国建立后任国防部长，指挥抗美援朝战争。1959年庐山会议受到错误批判。',
    relations: { participatedIn: ['xiangjiang','chishui'], belongs: ['longMarch'] }
  },

  linbiao: {
    type: 'person', id: 'linbiao',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/9/97/Lin_Biao.jpg',
   name: '林彪',
    nameEn: 'Lin Biao',
    lifetime: '1907-1971',
    role: '红军第一军团军团长',
    summary: '长征期间指挥红一军团——长征中最精锐的部队。先后参加湘江战役、遵义战役、四渡赤水、强渡大渡河、飞夺泸定桥等几乎所有重大战斗。1935年9月攻占腊子口为红军突破最后一道天险。1955年被授予元帅军衔。',
    biography: '林彪生于湖北黄冈。1928年上井冈山，年仅21岁便任红四军军长。长征中红一军团作为开路先锋，几乎参加了所有关键战斗。在泸定桥战役中指挥部队同时在两岸夹河而上，与刘伯承协调配合。到达陕北后任抗日军政大学校长。',
    relations: { participatedIn: ['xiangjiang','chishui','jinshajiang','dadubei'], belongs: ['longMarch'] }
  },

  liubocheng: {
    type: 'person', id: 'liubocheng',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Liu_Bocheng_in_1955.jpg',
   name: '刘伯承',
    nameEn: 'Liu Bocheng',
    lifetime: '1892-1986',
    role: '红军总参谋长，长征先遣司令',
    summary: '长征期间任红军总参谋长，并兼任中央红军先遣队司令——负责为全军开路。巧渡金沙江时在皎平渡组织指挥7条小船摆渡全军。强渡大渡河时和聂荣臻一起指挥安顺场强渡和飞夺泸定桥。以"战神"著称。1955年被授予元帅军衔。',
    biography: '刘伯承生于四川开县。辛亥革命后参加学生军。1927年参与领导南昌起义，后赴苏联学习军事。长征中任总参谋长。在遵义会议上支持毛泽东。四渡赤水、巧渡金沙江、强渡大渡河中作为前线指挥发挥了关键作用。与彝族首领小叶丹彝海结盟传为佳话。',
    relations: { participatedIn: ['jinshajiang','dadubei','chishui'], belongs: ['longMarch'] }
  },

  // ============================================================
  //  十三、腊子口战役（长征关键战役）
  // ============================================================
  lazikou: {
    type: 'war', id: 'lazikou',
    name: '腊子口战役',
    era: '红军长征',
    front: 'chinese',
    dateRange: '1935年9月16日 — 9月17日',
    summary: '腊子口战役是红军长征到达陕北前的最后一道天险。腊子口是甘南岷山山脉的隘口，宽仅约8米，两侧峭壁如削，有"一夫当关万夫莫开"之称。红军通过正面强攻和攀爬悬崖迂回包抄的战术，一举突破腊子口，打开了通往陕甘根据地的门户。',

    belligerents: {
      red: { name:'陕甘支队（中央红军主力）', shortName:'红军',
        commander:{ name:'毛泽东、彭德怀', frontline:'林彪（红一军团长）、聂荣臻（政委）', army:'红一军团第4团（团长王开湘、政委杨成武）' },
        strength:[{label:'总兵力',value:'约1.4万人',detail:'红军自毛儿盖出发以来已极度疲惫饥饿，弹药极度匮乏'}]
      },
      blue: { name:'国民党军新编第14师', shortName:'甘肃军阀',
        commander:{ name:'鲁大昌（新14师师长）', frontline:'第五团（守腊子口）' },
        strength:[{label:'兵力',value:'约1.5万人',detail:'新14师三个团+地方保安团。腊子口守军为第五团重兵把守'},
          {label:'工事',value:'碉堡群+交叉火力网',detail:'腊子口桥头筑有碉堡，机枪火力覆盖整个隘口。两侧山顶亦有兵力'}]
      }
    },

    phases: [
      { id:'assault', title:'正面强攻', date:'9月16日下午—17日凌晨',
        subTitle:'正面强攻与悬崖迂回结合',
        summary:'9月16日下午红四团先头连到达腊子口，立即发起试探性进攻。但隘口极窄，地形太险，正面兵力无法展开，多次冲锋均被碉堡机枪火力击退。傍晚，毛泽东、林彪、聂荣臻亲临前沿观察地形，决定调整战术：正面继续佯攻吸引火力，同时组织突击队从侧翼攀爬悬崖迂回敌后。',
        details:[
          '9月16日下午4时：红四团先头营到达腊子口，以第6连试攻，被敌猛烈火力击退',
          '红军地形侦察发现：腊子口两侧峭壁高约百余米，几乎垂直，但悬崖上隐约有早年猎人的踏脚孔',
          '毛泽东到前沿观察后决定：正面由政委杨成武指挥佯攻，团长王开湘带两个连从右侧悬崖迂回',
          '一个苗族战士自告奋勇，用带铁钩的竹竿率先爬上悬崖，在崖顶放下绳索',
          '迂回部队攀爬悬崖成功到达山顶——从崖顶俯瞰腊子口敌军阵地尽收眼底',
          '正面部队连续组织多次佯攻吸引敌军注意力'
        ],
        result:'迂回部队成功到达悬崖顶部，正面部队也逼近桥头，为总攻做好准备。' },
      { id:'total', title:'总攻夺隘', date:'9月17日凌晨',
        subTitle:'上下夹击，一举突破天险',
        summary:'9月17日凌晨，红军发起总攻。迂回至山顶的部队向敌军崖顶阵地发起攻击，同时正面部队向桥头发起猛攻。红军上下夹击，敌守军在三面打击下全线崩溃。至17日清晨，红军完全控制腊子口。',
        details:[
          '9月17日凌晨2时：迂回部队在崖顶发出信号弹，总攻开始',
          '正面部队第1连、第2连从正面猛冲，第6连继续佯攻吸引火力',
          '崖顶红军居高临下攻击山下碉堡，炸毁敌军火力点',
          '正面突击队冲到桥头，用手榴弹和刺刀与守军肉搏',
          '守军腹背受敌，全线动摇。天亮前阵地被红军完全突破',
          '鲁大昌在岷县闻讯后率残部弃阵而逃'
        ],
        result:'腊子口突破后红军乘胜追击，9月18日占领岷州哈达铺。哈达铺是长征中红军获得最大补给的地方，毛泽东在哈达铺从报纸上得知陕北有红军的消息，遂决定落脚陕北。',
        casualties:{red:'约100余人伤亡',blue:'约500余人伤亡+大量被俘'} }
    ],

    timeline: [
      { date:'1935-09-12', title:'俄界会议', description:'中共中央决定将红一方面军主力改编为陕甘支队，彭德怀任司令、毛泽东兼政委', type:'milestone' },
      { date:'1935-09-16', title:'腊子口战斗开始', description:'红军先头部队到达腊子口，正面强攻未果', type:'battle' },
      { date:'1935-09-17', title:'突破腊子口', description:'红军上下夹击突破天险，通往陕西的大门敞开', type:'battle' },
      { date:'1935-09-18', title:'到达哈达铺', description:'毛泽东从报纸上获知陕北有红军和根据地的消息', type:'milestone' },
      { date:'1935-10-19', title:'到达吴起镇', description:'中央红军到达陕北，长征胜利结束', type:'milestone' }
    ],

    relations: { belongs: ['longMarch'], follows: ['dadubei'], people: ['mao','pengdehuai','linbiao'] }
  },

  // ============================================================
  //  十四、不列颠之战（1940.7—10）
  // ============================================================
  britain: {
    type: 'war', id: 'britain',
    name: '不列颠之战',
    nameEn: 'Battle of Britain',
    era: '第二次世界大战 · 西线',
    front: 'western',
    dateRange: '1940年7月10日 — 10月31日',
    summary: '不列颠之战是二战中首次完全由空军决定胜负的战役。德国空军企图通过大规模轰炸取得对英国的制空权以迫使其投降或为入侵（海狮计划）创造条件。但在英国皇家空军的顽强抵抗下，德军损失惨重，最终不得不放弃入侵计划。丘吉尔称："在人类战争史上，从来没有这么少的人为这么多的人作出过这么大的贡献。"',

    belligerents: {
      red: {
        name:'英国皇家空军（RAF）', shortName:'英国',
        commander:{ name:'丘吉尔（首相）', frontline:'道丁上将（战斗机司令）、帕克（第11大队）、马洛里（第12大队）', remark:'道丁将军顶住了政治压力，坚持将战斗机主力保留在本土防御，不派往法国战场消耗。他指挥的"不列颠之战"是二战中最关键的防御战役之一。' },
        strength:[
          {label:'战斗机',value:'约750架',detail:'飓风式约550架、喷火式约200架。飓风负责攻击轰炸机，喷火负责对付德军战斗机'},
          {label:'飞行员',value:'约1400人',detail:'含波兰、捷克、加拿大、新西兰等国飞行员。其中波兰飞行员占击落敌机总数的约12%'},
          {label:'雷达',value:'Chain Home雷达链',detail:'英国沿东海岸和南海岸部署了Chain Home雷达站，能够在德机距离海岸100公里时发出预警'},
          {label:'优势',value:'本土作战',detail:'被击落的飞行员可弹射跳伞后次日重返战斗；飞机可在本厂修理后快速归建'}
        ]
      },
      blue: {
        name:'德国空军（Luftwaffe）', shortName:'德国',
        commander:{ name:'戈林（空军元帅）', frontline:'凯塞林（第2航空队）、施佩勒（第3航空队）', remark:'戈林反复改变战略目标——从摧毁英国空军到轰炸伦敦，使英军获得了喘息之机。这是德军的重大战略性错误。' },
        strength:[
          {label:'飞机总数',value:'约2600架',detail:'Bf-109战斗机约870架、Bf-110双发战斗机约316架、He-111轰炸机约550架、Ju-88约430架、Ju-87约280架'},
          {label:'飞行员',value:'约4500人',detail:'经验丰富——多数参加过西班牙内战、波兰战役和法国战役'},
          {label:'劣势',value:'外线作战',detail:'Bf-109续航力短，在英伦上空作战时间仅约15分钟即需返航；被击落飞行员的逃生率极低'},
          {label:'战略',value:'目标不明确',detail:'戈林频繁变换攻击目标——英吉利海峡→英国机场→伦敦→城镇，每次变换都给了英军喘息机会'}
        ]
      }
    },

    phases: [
      { id:'kanalkampf', title:'海峡之战', date:'7月10日—8月11日',
        subTitle:'德军进攻英吉利海峡船队，试探性阶段',
        summary:'德军首先攻击英吉利海峡的英国船队和英国南部港口，目的是封锁英国海上交通线并引诱英国战斗机出战。同时，德军也在试探英国空军的防空反应和雷达系统。在此阶段，双方损失相当。',
        details:[
          '德军攻击英吉利海峡的护航船队和多佛尔港区',
          '英军雷达首次发挥关键作用——当德机仍距英国海岸100余公里时即被发现，英军可精准部署拦截',
          '此阶段英军损失约150架飞机，德军约200架'
        ],
        result:'德军未能封锁英国海峡运输，但取得了部分战术经验。英军雷达系统在此战中证明了其价值。' },
      { id:'adlertag', title:'"鹰日"攻势', date:'8月13日—9月6日',
        subTitle:'德军集中攻击英国机场和雷达站，最危急的阶段',
        summary:'8月13日"鹰日"（Adlertag），德军发动大规模空袭，主要目标是英国南部的战斗机机场、雷达站和飞机制造厂。这是不列颠之战中最关键的阶段——英国空军的指挥系统和防御网络面临瓦解的威胁。道丁将军被迫在前线机场受损严重时下令向北转移中队。',
        details:[
          '8月13日："鹰日"行动开始。德军出动约1500架次',
          '8月15日：德军发起最大规模进攻，出动约2000架次。英军击落约75架德机'>
          '8月24日-9月6日：这是最危险的时期。英军第11大队的7个前进机场遭到严重破坏，6个雷达站受损，英军损失约300架飞机',
          '英军飞行员极度疲劳——许多人每天起飞4-5次，每次战斗后需立即重新装弹加油',
          '9月1日前后是英军最困难的时刻——机场无法正常工作，指挥通信系统濒临崩溃'
        ],
        result:'如果德军再继续攻击机场一两周，英国空军的防守体系可能崩溃。但德军在此关键时刻改变了目标。',
        casualties:{red:'约300架飞机+飞行员约90人阵亡',blue:'约350架飞机'} },
      { id:'london', title:'轰炸伦敦', date:'9月7日—10月31日',
        subTitle:'德军战略转向轰炸伦敦，英军转危为安',
        summary:'8月24日夜间，一架德军轰炸机偶然飞入伦敦上空投下炸弹。作为报复，英军次日夜袭柏林。希特勒大怒，下令将空袭重点转向伦敦。9月7日下午，德军出动约1000架飞机轰炸伦敦——这是人类历史上第一次大规模对平民城市的战略轰炸。这个战略性错误使英国空军得以喘息并恢复实力。9月15日（后称"不列颠之战日"），英军击退德军最大规模白天空袭，成为战役转折点。10月，希特勒秘密取消"海狮计划"。',
        details:[
          '8月24日：德军误炸伦敦。丘吉尔下令报复柏林',
          '8月25日：英军81架轰炸机夜袭柏林。虽然实际损失远小于宣传，但戈林此前曾保证"柏林不会遭到一颗炸弹轰炸"',
          '9月7日：德军开始"伦敦大轰炸"——约1000架飞机轰炸伦敦东区和泰晤士河码头，约300平民死亡',
          '9月15日：不列颠之战日。德军发动最大规模白天空袭，被英军击退。击落德机约60架，英军仅损失约26架。此日标志着德军未能取得制空权',
          '9月17日：希特勒无限期推迟"海狮计划"',
          '10月：德军转入对伦敦的夜间轰炸（"闪电战"），持续至1941年5月',
          '伦敦居民在轰炸期间躲避地铁站。圣保罗大教堂在空袭中奇迹般完好无损，成为英国不屈精神的象征'
        ],
        result:'不列颠之战以英国的胜利告终。这是德国在二战中的第一次重大失败。丘吉尔说："从未有这么少的人为这么多的人作出过这么大的贡献。"不列颠之战迫使希特勒放弃入侵英国的计划，将战略重心转向苏联——"巴巴罗萨"行动。',
        casualties:{red:'约900架飞机+500飞行员阵亡',blue:'约1800架飞机+2500飞行员阵亡'} }
    ],

    timeline: [
      { date:'1940-07-10', title:'不列颠之战开始', description:'德军攻击英吉利海峡船队', type:'battle' },
      { date:'1940-08-13', title:'"鹰日"行动', description:'德军大规模攻击英国机场和雷达站', type:'battle' },
      { date:'1940-09-07', title:'德军轰炸伦敦', description:'战略目标转向伦敦，英军得以喘息', type:'milestone' },
      { date:'1940-09-15', title:'不列颠之战日', description:'英军击退德军最大规模进攻，战役转折点', type:'battle' },
      { date:'1940-10-31', title:'战役结束', description:'德军取消海狮计划，英国保持独立', type:'milestone' }
    ],

    relations: { people: ['churchill','hitler','roosevelt'], techs: ['spitfire','bf109'] }
  },

  // ============================================================
  //  十五、柏林战役（1945.4.16—5.2）
  // ============================================================
  berlin: {
    type: 'war', id: 'berlin',
    name: '柏林战役',
    nameEn: 'Battle of Berlin',
    era: '第二次世界大战 · 东线',
    front: 'soviet',
    dateRange: '1945年4月16日 — 5月2日',
    summary: '柏林战役是二战欧洲战场的最后一役。苏军集中约250万人、6200辆坦克、7500架飞机，兵分三路向柏林发起总攻。4月25日苏军完成对柏林的合围，4月30日希特勒在地堡中自杀，5月2日柏林守军投降。5月8日德国签署无条件投降书。',

    belligerents: {
      red: {
        name:'苏联红军', shortName:'苏军',
        commander:{ name:'斯大林（最高统帅）', frontline:'朱可夫（白俄罗斯第一方面军）、科涅夫（乌克兰第一方面军）、罗科索夫斯基（白俄罗斯第二方面军）', remark:'攻克柏林是朱可夫、科涅夫、罗科索夫斯基三人之间的竞赛。朱可夫的部队第一个到达国会大厦并升起红旗。' },
        strength:[
          {label:'总兵力',value:'约250万人',detail:'白俄罗斯第一方面军90万、乌克兰第一方面军60万、白俄罗斯第二方面军50万、辅助部队50万'},
          {label:'坦克与自行火炮',value:'约6250辆',detail:'含T-34/85、IS-2、ISU-152'},
          {label:'火炮',value:'约42000门',detail:'炮火密度达到二战最高水平——每公里正面约300门火炮'},
          {label:'飞机',value:'约7500架',detail:'苏军拥有绝对制空权'}
        ]
      },
      blue: {
        name:'德国国防军', shortName:'德军',
        commander:{ name:'希特勒（自杀）', frontline:'凯特尔（陆军总参谋长）、魏德林（柏林城防司令）' },
        strength:[
          {label:'兵力',value:'约76万人',detail:'正规军约45万+国民冲锋队约5万+警察、消防、希特勒青年团等。多数为老弱残兵'},
          {label:'坦克',value:'约1500辆',detail:'含虎式、豹式。但大量坦克被部署在城外阵地而非城内'},
          {label:'飞机',value:'约300架',detail:'燃料极度短缺，大多数飞机无法起飞'},
          {label:'士气',value:'绝望但顽固',detail:'党卫军的督战队使许多德军士兵在绝望中继续战斗'}
        ]
      }
    },

    phases: [
      { id:'seelow', title:'突破奥得河—尼斯河防线', date:'4月16日—20日',
        subTitle:'朱可夫强攻泽洛高地，代价惨重',
        summary:'4月16日凌晨3时，朱可夫在白俄罗斯第一方面军发起总攻——使用143部探照灯照射德军阵地。但泽洛高地是柏林以东的天然屏障，德军在此集中了最精锐的防御部队。朱可夫的正面强攻遭到了顽强抵抗，损失惨重。科涅夫的乌克兰第一方面军在南线突破较顺利。4月18日朱可夫终于攻占泽洛高地。4月20日苏军开始炮击柏林市区。',
        details:[
          '4月16日凌晨3时：苏军开始炮火准备，随后143部探照灯照射，步兵发起冲锋',
          '但提前打开的探照灯效果适得其反——烟雾和尘土反射光线使苏军步兵视野受阻',
          '泽洛高地上的德军（第9集团军）火力猛烈，苏军第一天仅推进3-6公里',
          '斯大林不满朱可夫的进攻速度，下令科涅夫从南线调动装甲部队向柏林突击',
          '4月18日苏军付出巨大代价攻占泽洛高地',
          '4月20日（希特勒生日）：苏军远程炮兵开始炮击柏林',
          '科涅夫的坦克部队推进更快，接近柏林南郊'
        ],
        result:'苏军突破德军外围防线，兵临柏林城下。朱可夫的正面强攻代价最大。科涅夫从南线的突破为后续合围柏林创造了条件。',
        casualties:{red:'约3万人',blue:'约1.2万人'} },
      { id:'encircle_berlin', title:'合围柏林', date:'4月21日—25日',
        subTitle:'苏军完成对柏林的全面包围',
        summary:'4月21日朱可夫部队从东面突入柏林市区。科涅夫从南面包抄。4月25日苏军在柏林以西的波茨坦会师——柏林被完全合围，城内约30万德军成为瓮中之鳖。',
        details:[
          '4月21日：朱可夫部队突入柏林东郊和北郊',
          '4月22日：希特勒在地堡中承认战争失败，但仍拒绝投降',
          '4月23日：科涅夫部队从南面和西南面突入市区',
          '4月25日：白俄罗斯第一方面军和乌克兰第一方面军在波茨坦会师，柏林被完全包围',
          '同一天，美军和苏军在易北河会师——德国被切成两半'
        ],
        result:'柏林被完全合围。希特勒承认战争失败但拒绝投降。城内约30万德军陷入绝境。' },
      { id:'reichstag', title:'攻克国会大厦', date:'4月26日—5月2日',
        subTitle:'红旗插上国会大厦，希特勒自杀',
        summary:'4月26日起苏军在柏林城内逐街逐屋推进。4月28日苏军接近蒂尔加藤和总理府。4月30日下午希特勒在总理府地堡中与爱娃·勃劳恩结婚后自杀。同日傍晚，苏军攻占国会大厦，叶戈罗夫和坎塔里亚将红旗插上大厦屋顶。5月2日柏林城防司令魏德林将军率部投降。5月8日德国签署无条件投降书。',
        details:[
          '4月26-28日：苏军逐街逐屋推进，柏林城内的战斗极为惨烈',
          '4月28日：苏军攻占莫阿比特监狱，距总理府仅约1公里',
          '4月29日：希特勒与爱娃·勃劳恩在地堡中结婚，随后口述政治遗嘱',
          '4月30日15时30分：希特勒用手枪自杀。勃劳恩服毒自杀',
          '傍晚：苏军第150步兵师攻占国会大厦，叶戈罗夫和坎塔里亚将红旗插上穹顶',
          '5月1日：德军参谋长克雷布斯与苏军谈判要求停火，被拒绝',
          '5月2日6时：柏林城防司令魏德林向苏军投降。柏林战役结束',
          '5月7日：德军在兰斯签署投降书（西方盟军方）',
          '5月8日深夜：德军在柏林-卡尔斯霍斯特签署无条件投降书（苏军方）。欧洲战场正式结束'
        ],
        result:'欧洲战场的最后一役。希特勒自杀，柏林陷落，德国无条件投降。苏军赢得了二战的最终胜利，但也付出了约36万人伤亡的代价。',
        casualties:{red:'约36万人伤亡（含市区巷战阶段）',blue:'约40万人伤亡+被俘'} }
    ],

    timeline: [
      { date:'1945-04-16', title:'柏林战役开始', description:'苏军强攻泽洛高地', type:'battle' },
      { date:'1945-04-20', title:'苏军炮击柏林市区', description:'远程炮兵开始炮击柏林', type:'battle' },
      { date:'1945-04-25', title:'柏林被完全合围', description:'苏军东西对进在波茨坦会师', type:'milestone' },
      { date:'1945-04-30', title:'希特勒自杀', description:'红旗插上国会大厦', type:'milestone' },
      { date:'1945-05-02', title:'柏林守军投降', description:'柏林城防司令魏德林投降', type:'milestone' },
      { date:'1945-05-08', title:'德国无条件投降', description:'欧洲战场结束', type:'milestone' }
    ],

    relations: { people: ['zhukov','hitler','stalin','roosevelt','churchill'], techs: ['t34'], precedes: ['britain'], follows: ['normandy'] }
  },

  // ============================================================
  //  十六、中途岛战役（1942.6.4—6.7）
  // ============================================================
  midway: {
    type: 'war', id: 'midway',
    name: '中途岛战役',
    nameEn: 'Battle of Midway',
    era: '第二次世界大战 · 太平洋战场',
    front: 'pacific',
    dateRange: '1942年6月4日 — 6月7日',
    summary: '中途岛战役是太平洋战争的转折点。日本海军企图通过进攻中途岛诱出美军航母并一举歼灭。但美军破译了日本海军密码（JN-25），尼米兹预先部署了仅剩的三艘航母。战斗中，美军俯冲轰炸机在几分钟内一举击沉日军三艘主力航母（赤城、加贺、苍龙），仅存的飞龙号当天也被击沉。日本海军损失了联合舰队最精锐的4艘航母和大量尖子飞行员，此后彻底丧失战略主动权。',

    belligerents: {
      red: {
        name:'美国海军太平洋舰队', shortName:'美军',
        commander:{ name:'尼米兹上将（太平洋舰队司令）', frontline:'弗莱彻（第17特混舰队）、斯普鲁恩斯（第16特混舰队）', remark:'得益于情报破译（JN-25密码），美军对日军计划了如指掌。尼米兹提前将仅有的三艘航母部署在有利阵位。' },
        strength:[
          {label:'航母',value:'3艘',detail:'"企业"号、"大黄蜂"号、"约克城"号（约克城在珊瑚海受损，在珍珠港72小时抢修后赶上战役）'},
          {label:'舰艇总数',value:'约76艘',detail:'含8艘巡洋舰、15艘驱逐舰、25艘潜艇'},
          {label:'飞机',value:'约233架',detail:'含F4F野猫战斗机、SBD无畏式俯冲轰炸机、TBD蹂躏者鱼雷机'},
          {label:'情报优势',value:'决定性',detail:'美军破译JN-25密码，准确知道日军进攻时间和目标'}
        ]
      },
      blue: {
        name:'日本海军联合舰队', shortName:'日军',
        commander:{ name:'山本五十六大将（联合舰队司令）', frontline:'南云忠一（第一机动舰队司令）', remark:'山本计划过于复杂——分兵多路同时进攻中途岛和阿留申群岛。南云舰队同时担负攻击中途岛和歼灭美军航母的双重任务，指挥程序僵化——在决定换装对舰攻击弹药时遭遇美军俯冲轰炸机攻击。' },
        strength:[
          {label:'航母',value:'4艘',detail:'"赤城"、"加贺"、"苍龙"、"飞龙"——日本海军最精锐的4艘主力航母，参与珍珠港袭击'},
          {label:'战列舰',value:'7艘',detail:'含世界最大战列舰"大和"号（旗舰，但在战役中未发射一发炮弹）'},
          {label:'舰艇总数',value:'约160艘',detail:'含11艘战列舰、20余艘巡洋舰、65艘驱逐舰'},
          {label:'飞机',value:'约233架舰载机',detail:'含零式战斗机、九九式俯冲轰炸机、九七式鱼雷机'}
        ]
      }
    },

    phases: [
      { id:'prelude', title:'情报博弈与兵力部署', date:'5月—6月3日',
        subTitle:'美军破译日方密码，尼米兹以逸待劳',
        summary:'美军情报站（罗彻福特上校领导）成功破译日本海军的JN-25密码，确认日军的攻击目标就是"AF"（中途岛）。尼米兹上将设下圈套：让中途岛发报称"岛上淡水设备故障"，不久即截获日军报告中途岛"淡水短缺"的情报——确认无误。尼米兹命令斯普鲁恩斯和弗莱彻率三艘航母先行埋伏。山本五十六的庞大舰队分兵数路，因阿留申群岛佯攻分散了兵力。',
        details:[
          '美军在夏威夷的情报站（代号"海波"）成功破译JN-25密码，确认日军计划攻占"AF"',
          '尼米兹巧妙设局——令中途岛发假报文称淡水设备故障。日军截获后果然向东京报告"AF淡水短缺"',
          '尼米兹下令约克城号航母在珍珠港奇迹般72小时抢修，赶上战役',
          '山本五十六将舰队分成六支——主力、第一机动舰队（南云）、中途岛攻略舰队、阿留申牵制舰队等',
          '分兵多路的策略削弱了日军在主要方向上的兵力集中'
        ],
        result:'美军掌握了完全的战场主动权——知道日军何时何地来攻，以逸待劳。山本的复杂分兵计划反而不利于集中兵力。',
        casualties:{red:'无',blue:'无'} },
      { id:'dawn', title:'6月4日黎明：发现与攻击', date:'6月4日凌晨—10时',
        subTitle:'日军攻击中途岛，美军航母进入战机',
        summary:'6月4日凌晨4时30分，南云中将的4艘航母抵达中途岛西北约240海里处，派出108架飞机攻击中途岛。岛上美军早有准备，升空所有飞机拦截。清晨，美军从中途岛起飞的岸基飞机和从航母起飞的鱼雷机对日军舰队实施了零散而勇敢的攻击——但鱼雷老旧、速度慢、没有护航，几乎全部被零式战斗机和防空火力击落。鱼雷机中队的牺牲虽然没有击中日舰，却为俯冲轰炸机创造了关键的机会。',
        details:[
          '4:30：南云命令第一波飞机攻击中途岛，同时第二波飞机挂载鱼雷待命',
          '6:16：中途岛上的美军飞机起飞拦截日机，但岛上的岸基飞机（B-17、SBD、TBF）对日军舰队的空中攻击均告失败',
          '7:05-8:20：美军鱼雷机中队（TBD蹂躏者）从航母起飞，分批次对日军舰队发起攻击——因速度慢且无战斗机护航，41架鱼雷机中仅6架返航，未取得任何命中',
          '在此期间，南云收到"需要第二次攻击中途岛"的请求——他的第一波飞机返航需要降落',
          '南云面临困境：换装对舰弹药还是保持对地攻击弹药？8:30左右他下令换装——这造成了一个致命的半小时窗口',
          '零式战斗机刚在低空击落了全部鱼雷机，正在低空域俯冲追击——这也使它们没有及时发现从高空俯冲而来的SBD无畏式'
        ],
        result:'美军鱼雷机付出了惨重的牺牲（全部41架中35架被击落），但成功引开了零式战斗机的注意力。它们没有击中日舰，却为即将到来的俯冲轰炸创造了关键条件。' },
      { id:'five_minutes', title:'"命运的五分钟"', date:'6月4日10时20分—10时28分',
        subTitle:'美军俯冲轰炸机一击定乾坤',
        summary:'上午10时20分，斯普鲁恩斯舰队第16特混舰队的SBD无畏式俯冲轰炸机飞抵日军舰队上空。指挥官麦克拉斯基中校发现的日军"雪风"号驱逐舰的航迹，尾随其后找到了南云舰队。54架SBD分成两队——一队攻击"赤城"号和"加贺"号，另一队攻击"苍龙"号。日本海军的这3艘主力航母甲板上停满了加好油、装好弹的飞机（第二波攻击机群），正在准备起飞——被SBD俯冲轰炸打了个正着。瞬间，三艘航母变成火海。',
        details:[
          '麦克拉斯基中校因发现"雪风"号驱逐舰的航迹而找到日军舰队——被公认为整个太平洋战争中最重要的一次发现',
          '10:22-10:28：数分钟内，美军54架SBD无畏式俯冲轰炸机从约4500米高度向日军航母俯冲投弹',
          '"加贺"号：被至少4枚227公斤炸弹命中。其中一枚击中舰桥，炸死了包括舰长在内的所有高级军官。前部航空燃油库爆炸引发连锁反应',
          '"赤城"号：仅被1枚炸弹和1枚近失弹命中——但这致命的一弹击穿甲板在机库内爆炸，引爆了停放在机库的装满燃油和弹药的飞机',
          '"苍龙"号：3枚炸弹命中——同样甲板上停满飞机，从舰首到舰尾陷入火海',
          '8分钟内，三艘日本海军最精锐的航母失去战斗力并相继沉没',
          '南云中将被迫将旗舰转移到"长良"号轻巡洋舰',
          '日军仅剩"飞龙"号航母（山口多闻少将指挥）——立即发起反击'
        ],
        result:'美军以极小的代价（约17架SBD被击落）击沉日军3艘主力航母。日本海军的4艘主力航母仅剩"飞龙"号。战役胜负已定。',
        casualties:{red:'约17架飞机',blue:'3艘航母沉没。约300架飞机（含航母上的机群）。超过3000名经验丰富的舰员和飞行员阵亡'} },
      { id:'aftermath', title:'飞龙号的反击与覆灭', date:'6月4日中午—6月7日',
        subTitle:'日军的最后反扑和山本的撤退',
        summary:'飞龙号在山口多闻指挥下两度发起反攻。第一次攻击命中约克城号3枚炸弹使之失去动力，第二次由飞龙号的鱼雷机在傍晚攻击约克城号——约克城号被鱼雷命中后倾斜并沉没。但美军侦察机很快发现了飞龙号，下午5时左右从企业号起飞的24架SBD命中飞龙号4枚炸弹，使之燃起大火。山口多闻下令弃舰后拒绝离舰，随舰沉没。6月5日凌晨山本下令撤退。6月6-7日，美军追击击沉日军"三隈"号重巡洋舰。中途岛战役结束。',
        details:[
          '11:00左右：飞龙号派出18架九九式俯冲轰炸机和6架零式战斗机反击',
          '约克城号被命中3枚炸弹，严重受损但一度恢复动力',
          '14:30左右：飞龙号第二次反攻——10架九七式鱼雷机攻击约克城号',
          '约克城号被鱼雷命中后倾斜，舰长下令弃舰',
          '16:00：美军侦察机发现飞龙号，企业号起飞24架SBD攻击',
          '飞龙号被4枚炸弹命中，燃烧并沉没。山口多闻舰长拒绝弃舰',
          '6月5日凌晨2:55：山本五十六下令撤退',
          '6月6-7日：美军追击日军撤退部队，击沉重巡"三隈"号',
          '6月7日：约克城号在拖带过程中被日军潜艇伊-168击沉'
        ],
        result:'美军以损失1艘航母（约克城号）和1艘驱逐舰的代价，击沉日军4艘主力航母和1艘重巡洋舰。日本海军最精锐的4艘航母——全部参加过珍珠港袭击——在一天内覆灭。约2500名日军阵亡（含大量无法替代的尖子飞行员）。此战之后，日本海军在海战中丧失战略主动权，开始转入防御。',
        casualties:{red:'1艘航母（约克城号）+1艘驱逐舰+150架飞机+约360人阵亡',blue:'4艘航母+1艘重巡洋舰+约250架飞机+约3100人阵亡'} }
    ],

    timeline: [
      { date:'1942-05-07', title:'珊瑚海海战', description:'美日首次航母交战，约克城号受损', type:'battle' },
      { date:'1942-06-04', title:'中途岛战役开始', description:'日军攻击中途岛，美军鱼雷机攻击，SBD击沉3艘日军航母', type:'battle' },
      { date:'1942-06-04', title:'飞龙号的反击', description:'飞龙号两次反攻重创约克城号', type:'battle' },
      { date:'1942-06-04', title:'飞龙号被击沉', description:'美军SBD发现并击沉飞龙号', type:'battle' },
      { date:'1942-06-05', title:'山本下令撤退', description:'日军被打断进攻，太平洋战争转折点', type:'milestone' },
      { date:'1942-06-07', title:'约克城号沉没', description:'在拖带中被日军潜艇击沉', type:'milestone' }
    ],

    relations: { people: ['nimitz','yamamoto','roosevelt'], techs: ['zero','b17'] }
  },

  // ============================================================
  //  十七、人物补充
  // ============================================================
  churchill: {
    type: 'person', id: 'churchill',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/b/bc/Sir_Winston_Churchill_1945.jpg',
   name: '温斯顿·丘吉尔',
    nameEn: 'Winston Churchill',
    lifetime: '1874-1965',
    role: '英国首相，二战盟国三巨头之一',
    summary: '1940年至1945年任英国首相，在不列颠之战最黑暗的时期领导英国坚持抵抗。以钢铁般的意志和雄辩的演说鼓舞了英国和自由世界。主张先击败纳粹德国再处理太平洋战场的"欧洲优先"战略。与罗斯福的密切合作奠定了盟国胜利的基础。',
    biography: '丘吉尔生于英国贵族家庭，早年参军并担任战地记者。二战爆发后于1940年5月接替张伯伦出任首相。在法国沦陷、英国孤军奋战的危难关头，丘吉尔以"我们将在海滩上战斗"等一系列著名演说鼓舞英国士气。与罗斯福签订《大西洋宪章》，推动美国参战。战后发表"铁幕演说"开启冷战。1953年获诺贝尔文学奖。',
    relations: { participatedIn: ['britain','normandy','berlin'] }
  },

  roosevelt: {
    type: 'person', id: 'roosevelt',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/0/08/FDR_1944_Color_Portrait.jpg',
   name: '富兰克林·罗斯福',
    nameEn: 'Franklin D. Roosevelt',
    lifetime: '1882-1945',
    role: '美国总统，二战盟国三巨头之一',
    summary: '美国历史上唯一连任四届的总统。在1933年推行新政应对大萧条。二战中实施租借法案援助盟国，珍珠港事件后领导美国全面参战。与丘吉尔、斯大林共同规划了盟国战略和战后世界秩序。1945年4月12日于任内去世。',
    biography: '罗斯福生于纽约州富商家庭，1921年患脊髓灰质炎导致下肢瘫痪。1933年就任总统后推行"新政"。二战爆发后推动修订《中立法》，实施"租借法案"。与丘吉尔签署《大西洋宪章》。珍珠港事件后对日德意宣战。与斯大林在德黑兰和雅尔塔会晤。1945年4月12日在佐治亚温泉因脑溢血去世，距德国投降不到一个月。',
    relations: { participatedIn: ['normandy','midway','berlin'] }
  },

  nimitz: {
    type: 'person', id: 'nimitz',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Chester_Nimitz_1945.jpg',
   name: '切斯特·尼米兹',
    nameEn: 'Chester Nimitz',
    lifetime: '1885-1966',
    role: '美国海军五星上将，太平洋舰队司令',
    summary: '珍珠港事件后接任太平洋舰队司令。在中途岛战役中，凭借对破译情报的信任和果断决策，以三艘航母迎战日军四艘航母并取得了决定性胜利。此后通过"蛙跳"战术（越岛作战）逐步逼近日本本土。1945年在密苏里号战列舰上代表美国接受日本投降。',
    biography: '尼米兹生于德克萨斯州。珍珠港事件后临危受命。中途岛战役中完全信任情报部门破译的日军密码，以逸待劳取得决定性胜利。此后指挥太平洋战争——瓜岛、吉尔伯特群岛、马绍尔群岛、马里亚纳群岛、菲律宾、硫磺岛、冲绳。其"蛙跳"战术避免了与日军逐岛争夺，大大减少了美军伤亡。1945年9月2日在密苏里号上签署日本投降书。',
    relations: { participatedIn: ['midway'] }
  },

  yamamoto: {
    type: 'person', id: 'yamamoto',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/5/52/Isoroku_Yamamoto_1944.jpg',
   name: '山本五十六',
    nameEn: 'Isoroku Yamamoto',
    lifetime: '1884-1943',
    role: '日本海军联合舰队司令长官',
    summary: '日本海军最杰出的战略家。珍珠港袭击策划者和指挥者。在哈佛留学，对美国工业实力有深刻认识。中途岛战役中因战略计划过于复杂而遭失败。1943年4月18日乘飞机视察前线时被美军P-38战斗机截击阵亡（"复仇者"行动）。',
    biography: '山本生于新潟县长冈市。曾留学哈佛大学和担任驻美武官——因此对美国工业实力有深刻认识，曾警告"与美国开战一年尚可维持，三年以上毫无把握"。策划珍珠港袭击获得成功。但中途岛战役中因舰队分兵而遭失败。1943年4月，美军破译密码获知其飞行计划，派出P-38战斗机的"复仇者"行动将其击毙。毙命后日本海军的战略天才出现真空。',
    relations: { participatedIn: ['midway'] }
  },

  // ============================================================
  //  十八、技术装备补充
  // ============================================================
  spitfire: {
    type: 'tech', id: 'spitfire',
    name: '喷火式战斗机',
    nameEn: 'Supermarine Spitfire',
    category: '军用飞机',
    era: '第二次世界大战',
    summary: '喷火式是英国皇家空军的主力战斗机，不列颠之战中的中坚力量。以优美的椭圆翼设计著称，速度和机动性均优于同期的Bf-109。在1940年的不列颠之战中与飓风式战斗机配合，成功击败了德国空军。总产量超过20000架，各型号持续服役至1950年代。',
    description: '喷火式由超级马林公司的R.J.米切尔设计，1936年首飞。其标志性的椭圆翼使翼面积最大化同时保持最小阻力，兼顾了升力、机动性和速度。装备劳斯莱斯梅林发动机（后期为格里芬发动机），最高速度约600km/h。武备从最初的8挺.303机枪升级至2门20mm机炮+4挺机枪。喷火式的最大弱点是航程较短——这使其在1942年后的太平洋战场中处于劣势，但在欧洲战场足以覆盖需要。',
    counterTo: ['bf109'],
    relations: { appliedIn: ['britain'] }
  },

  zero: {
    type: 'tech', id: 'zero',
    name: '零式舰载战斗机',
    nameEn: 'Mitsubishi A6M Zero',
    category: '军用飞机',
    era: '第二次世界大战',
    summary: '零式战斗机是日本海军的舰载主力战斗机，太平洋战争初期性能超群的传奇战机。以其极端的轻量化设计和惊人的机动性著称——早期型号的转弯半径和爬升率均优于盟军战机。但随着战争进行，零式缺乏装甲和自密封油箱的弱点暴露无遗。后期被美军F6F地狱猫和F4U海盗式全面超越。总产量约11000架。',
    description: '零式由三菱重工掘越二郎设计，1939年首飞。为达到预定的极度轻量化指标，设计上牺牲了飞行员防护和结构强度——没有装甲板、没有自密封油箱。在战争初期，零式凭借超强的机动性在太平洋上空几乎无敌。但在中途岛战役中，美军通过缴获的完整零式（在阿留申群岛迫降的一架）进行测试后，找到了零式的弱点：高速俯冲时副翼变重、滚转率下降。此后美军的"萨奇剪"战术（以双机配合相互掩护）使零式的优势被抵消。',
    counterTo: ['hellcat'],
    relations: { appliedIn: ['midway'] }
  },

  b17: {
    type: 'tech', id: 'b17',
    name: 'B-17"飞行堡垒"轰炸机',
    nameEn: 'Boeing B-17 Flying Fortress',
    category: '军用飞机',
    era: '第二次世界大战',
    summary: 'B-17是二战中美军对德战略轰炸的主力机型。以坚固的机身、强大的防御火力和优秀的生存能力著称——"飞行堡垒"之名名副其实。在无战斗机护航深入德国腹地的"白昼精确轰炸"行动中承受了惨重损失。B-17共生产约12700架，在欧洲战场投弹量超过64万吨。',
    description: 'B-17由波音公司设计，1935年首飞。最大特色是密集的防御火力——机上装有多达13挺M2 .50口径机枪，覆盖各个方向。早期型号没有战斗机护航时，B-17以"箱式编队"（Box Formation）进行集中防御。但在1943年对德国施韦因富特轴承厂的轰炸中（"星期四大袭击"），美军的无护航轰炸损失高达29%，证明没有战斗机掩护的轰炸是不可持续的。P-51野马战斗机服役后彻底改变了这一状况。B-17的可靠性极高——许多飞机带伤返航后仍有"故事"可讲。',
    relations: { appliedIn: ['britain'] }
  },

  // ============================================================
  //  十九、太平洋战场专题
  // ============================================================
  pacific: {
    type: 'topic', id: 'pacific',
    name: '太平洋战争',
    era: '1941—1945',
    summary: '太平洋战争是二战中在亚洲和太平洋地区进行的战争，从1941年12月日本偷袭珍珠港开始，至1945年9月日本投降结束。以航母海战、岛屿争夺和战略轰炸为特征。中途岛战役是太平洋战争的转折点。',
    description: '1941年12月7日日本袭击珍珠港，太平洋战争爆发。初期日军横扫东南亚和西太平洋。1942年6月中途岛战役逆转态势。此后美军通过"蛙跳"战术逐步逼近日本本土。1944年菲律宾海战役和莱特湾海战摧毁了日本海军。1945年硫磺岛和冲绳战役展现了日军死守的决心。1945年8月美军在广岛和长崎投下原子弹，8月15日日本宣布投降。太平洋战争既是海军航空兵和航母的决战舞台，也充满了丛林中、岛屿上最残酷的陆战。',
    timeline: [
      { date:'1941-12-07', title:'珍珠港袭击', description:'日本偷袭珍珠港，美国参战', type:'war' },
      { date:'1942-06-04', title:'中途岛战役', description:'太平洋战争转折点，日军4艘航母沉没', type:'war' },
      { date:'1942-08-07', title:'瓜达尔卡纳尔战役', description:'美军首次登陆进攻日军据点，持续6个月', type:'war' },
      { date:'1944-06-19', title:'菲律宾海战役', description:'"马里亚纳猎火鸡"，日本海军航空兵覆灭', type:'war' },
      { date:'1945-02-19', title:'硫磺岛战役', description:'美军付出巨大代价攻占硫磺岛', type:'war' },
      { date:'1945-04-01', title:'冲绳战役', description:'二战中最后一场大规模战役', type:'war' },
      { date:'1945-08-06', title:'广岛原子弹', description:'人类首次核武器实战', type:'milestone' },
      { date:'1945-08-15', title:'日本投降', description:'太平洋战争结束，二战全面结束', type:'milestone' }
    ],
    relations: { wars: ['midway'], people: ['nimitz','yamamoto','roosevelt'] }
  },

  // ============================================================
  //  二十、金融史专题
  // ============================================================
  financialHistory: {
    type: 'topic', id: 'financialHistory',
    name: '世界金融史',
    era: '公元前7世纪 — 至今',
    summary: '金融史是理解历史进程的核心维度之一。从古希腊的银币到比特币，金融体系的演变始终与战争、王朝兴衰和技术革命紧密交织。许多历史重大事件的深层原因不在战场上，而在账簿和资产负债表上。',
    description: '金融史揭示了人类管理价值和风险的方式如何塑造了文明。古希腊的银币体系支撑了雅典的海上帝国；美第奇家族的银行网络催生了文艺复兴；荷兰东印度公司的股票发行开启了现代资本市场；英格兰银行的创立奠定了中央银行制度；布雷顿森林体系塑造了战后全球经济秩序。每一次金融创新都极大地改变了社会运行方式。',

    timeline: [
      { date:'约前600年', title:'吕底亚王国铸币', description:'小亚细亚吕底亚人铸造金银合金硬币，西方货币体系的开端', type:'milestone' },
      { date:'约前500年', title:'雅典银币', description:'雅典利用劳里昂银矿铸造【猫头鹰】银币，成为地中海贸易首选货币', type:'milestone' },
      { date:'前211年', title:'罗马第纳尔银币', description:'罗马统一意大利后发行第纳尔银币，成为帝国货币标准', type:'milestone' },
      { date:'7世纪', title:'阿拉伯世界的汇票（Sakk）', description:'伊斯兰世界广泛使用汇票进行远程贸易结算——"支票"一词即源于Sakk', type:'milestone' },
      { date:'1024年', title:'中国宋代交子', description:'世界上最早的纸币，由四川商人发行，后收归官办', type:'milestone' },
      { date:'13—14世纪', title:'美第奇银行家族', description:'佛罗伦萨的美第奇家族建立跨国银行网络，为教皇和欧洲王室提供金融服务，同时赞助文艺复兴', type:'milestone' },
      { date:'1397—1494', title:'佛罗伦萨的银行业', description:'美第奇银行鼎盛时期在欧洲各大城市设有分行，发明了复式记账法和汇票贴现', type:'milestone' },
      { date:'1602年', title:'荷兰东印度公司上市', description:'世界上第一家股份制公司——在阿姆斯特丹证券交易所发行股票，第一个现代资本市场诞生', type:'milestone' },
      { date:'1694年', title:'英格兰银行成立', description:'为筹措战争经费而成立的世界上第一个现代中央银行，标志着中央银行制度的诞生', type:'milestone' },
      { date:'1720年', title:'南海泡沫与密西西比泡沫', description:'英国南海公司和法国密西西比公司股价暴涨后崩盘——人类最早的金融危机，损失惨重', type:'milestone' },
      { date:'19世纪', title:'金本位制的建立', description:'英国率先实行金本位制（1816年），随后扩展至全球。固定汇率体系促进了19世纪的全球化贸易', type:'milestone' },
      { date:'1913年', title:'美国联邦储备系统成立', description:'美国建立中央银行体系（美联储），为应对1907年金融恐慌。此后成为全球最有权势的金融机构', type:'milestone' },
      { date:'1914—1918', title:'一战与战争债券', description:'各交战国大规模发行战争债券融资。德国依赖国债，英法依赖美国贷款。战后赔款问题引发了德国的超级通货膨胀', type:'milestone' },
      { date:'1923年', title:'德国超级通货膨胀', description:'魏玛共和国为支付战争赔款印钞导致恶性通胀——1美元兑4.2万亿马克。中产阶级毕生积蓄归零，为纳粹上台铺平了道路', type:'milestone' },
      { date:'1929年', title:'华尔街大崩盘与大萧条', description:'1929年10月29日"黑色星期二"纽约股市暴跌，引发全球性大萧条。美国工业产值下降近50%，失业率达25%', type:'milestone' },
      { date:'1930年代', title:'凯恩斯革命', description:'约翰·梅纳德·凯恩斯发表《就业、利息和货币通论》，主张政府通过财政政策干预经济。二战期间各国大规模采用凯恩斯主义', type:'milestone' },
      { date:'1944年', title:'布雷顿森林体系', description:'44国在新罕布什尔州布雷顿森林开会，建立以美元为中心的固定汇率体系。美元与黄金挂钩（35美元/盎司），各国货币与美元挂钩', type:'milestone' },
      { date:'1944年', title:'世界银行和IMF成立', description:'布雷顿森林会议决定成立国际复兴开发银行（世界银行）和国际货币基金组织（IMF）', type:'milestone' },
      { date:'1971年', title:'尼克松冲击：美元与黄金脱钩', description:'尼克松总统宣布停止美元兑换黄金，布雷顿森林体系解体。世界进入浮动汇率时代', type:'milestone' },
      { date:'1973年', title:'石油美元体系确立', description:'美国与沙特达成协议——石油交易以美元计价，沙特将石油收入投资于美国国债。美元霸权找到新锚', type:'milestone' },
      { date:'1990年代', title:'日本泡沫经济崩溃', description:'日本股市和房地产价格暴跌（日经指数从38900跌至14000），引发"失去的十年"', type:'milestone' },
      { date:'1997年', title:'亚洲金融危机', description:'泰国泰铢暴跌引发东南亚货币危机，蔓延至韩国和俄罗斯。IMF实施附带紧缩条件的救助', type:'milestone' },
      { date:'2008年', title:'全球金融危机', description:'雷曼兄弟破产引发自1929年以来最严重的全球金融危机。各国央行实施量化宽松（QE）政策', type:'milestone' },
      { date:'2009年', title:'比特币诞生', description:'中本聪发布比特币白皮书——去中心化加密货币。标志着数字货币时代的开始', type:'milestone' }
    ],
    relations: { people: ['roosevelt','stalin'], wars: ['stalingrad','moscow','normandy'], techs: ['b17'] }
  },

  // ============================================================
  //  二十一、阿拉曼战役（1942.10.23—11.11）
  // ============================================================
  elAlamein: {
    type: 'war', id: 'elAlamein',
    name: '阿拉曼战役',
    nameEn: 'Second Battle of El Alamein',
    era: '第二次世界大战 · 北非战场',
    front: 'northafrica',
    dateRange: '1942年10月23日 — 11月11日',
    summary: '阿拉曼战役是北非战场的转折点。蒙哥马利指挥英国第8集团军，在埃及阿拉曼防线对隆美尔的德意非洲军发动总攻。经过12天的激战，英军突破德军防线，迫使隆美尔长途撤退2400公里至突尼斯。丘吉尔说："在阿拉曼之前我们从未赢过一场战役；在阿拉曼之后我们从未输过。',

    belligerents: {
      red: {
        name:'英国第8集团军', shortName:'英军',
        commander:{ name:'蒙哥马利（第8集团军司令）', deputy:'亚历山大（中东总司令）', formations:'第30军（利斯）、第13军（霍罗克斯）、第10军（拉姆斯登）', remark:'蒙哥马利上任后彻底整顿了第8集团军的士气和战术。他的座右铭："不要打没有准备的仗。"他坚持要等到物资和兵力优势达到绝对最大化后才发起进攻。' },
        strength:[
          {label:'总兵力',value:'约22万人',detail:'含英军、澳军、新西兰军、南非军、印军等英联邦国家部队'},
          {label:'坦克',value:'约1029辆',detail:'含谢尔曼中型坦克约250辆（刚从美国运抵）、格兰特/李中型坦克、十字军和瓦伦丁轻型坦克'},
          {label:'火炮',value:'约2312门',detail:'含约900门25磅野战炮和约500门中型/重型火炮。火炮密度达到北非战场最高'},
          {label:'飞机',value:'约530架',detail:'含喷火式战斗机、飓风式战斗轰炸机。英军取得制空权'},
          {label:'补给',value:'充足',detail:'蒙哥马利坚持堆积了3个月的弹药和物资才发动进攻'}
        ]
      },
      blue: {
        name:'德意非洲军', shortName:'轴心国',
        commander:{ name:'隆美尔（元帅，战役期间在维也纳住院）', deputy:'施图姆（代理司令，战役首日阵亡）、冯·托马（代理司令，被俘）', remark:'隆美尔在阿拉曼战役前已返回德国休养。施图姆在战役首日死于心脏病发作。隆美尔10月25日紧急返回非洲，但为时已晚——英军的突破已在多个方向开始。' },
        strength:[
          {label:'兵力',value:'约10万人',detail:'德军约5万（非洲军主力），意大利军约5万。意军装备和训练远逊于德军'},
          {label:'坦克',value:'约496辆',detail:'德军约230辆（含虎式、三号、四号），意军约266辆（装备老旧）'},
          {label:'火炮',value:'约1400门',detail:'火炮数量不足，弹药匮乏'},
          {label:'补给',value:'极度短缺',detail:'地中海补给线被英军海空力量严重破坏。隆美尔部队每日需要400吨补给，实际只得到不足100吨'},
          {label:'燃料',value:'仅够3天',detail:'坦克装甲车辆因缺乏燃料无法进行大规模机动'}
        ]
      }
    },

    phases: [
      { id:'lightfoot', title:'"轻步"行动', date:'10月23日—25日',
        subTitle:'英军发起大规模炮火准备后总攻',
        summary:'10月23日21时40分，英军约900门火炮同时开火，炮火准备持续15分钟。随后步兵在雷场中开辟通道，工兵在雷区中清除地雷。英军计划"轻步"行动——从北面突破，由南非和澳军从南面佯攻。但第一天夜间突破进展缓慢，英军的雷场清除速度远慢于预期。',
        details:[
          '10月23日21:40：英军900门火炮齐射——阿拉曼战役开始',
          '步兵在炮火掩护下推进——第30军发起主攻，第13军在南线佯攻',
          '工兵在雷区中用手工清除地雷，在德军的反坦克火网下伤亡惨重',
          '德意军代理司令施图姆在视察前线时报心脏病突发死亡',
          '至24日清晨，英军在多个方向取得了约5公里的突破'
        ],
        result:'英军完成了第一步突破，但速度远慢于预期。德军紧急召隆美尔从奥地利飞回非洲。',
        casualties:{red:'约4000人',blue:'约3000人'} },
      { id:'dogfight', title:'断粮道之战', date:'10月26日—11月1日',
        subTitle:'英军不断进攻消耗德军，隆美尔兵临弹尽',
        summary:'隆美尔10月25日飞回前线，立即组织反击。英澳军在10月26-27日攻击"断粮道"（Rahman Track）附近的德军阵地——这是德军补给线的关键。双方在基德尼岭（Kidney Ridge）展开激战。10月30日澳军在新西兰师配合下从北侧突破公路，威胁德军交通线。隆美尔的燃料和弹药已消耗殆尽。',
        details:[
          '10月25日晚：隆美尔返回前线，立即组织防御',
          '10月26-27日：英军攻击"断粮道"附近的德军阵地——基德尼岭的坦克战异常激烈',
          '英军谢尔曼坦克首次大规模投入北非战场，虽然性能逊于虎式，但数量优势开始显现',
          '10月28-29日：澳军第9师在海岸公路方向突破，威胁德军最后的补给通道',
          '隆美尔命令预备队全部投入，赌上了最后的装甲力量'
        ],
        result:'英军不断消耗德军预备队和装甲力量。隆美尔的燃料仅够3天——他无法实施大规模机动反攻。',
        casualties:{red:'约8000人',blue:'约6000人+约100辆坦克'} },
      { id:'supercharge', title:'"超级冲锋"行动', date:'11月2日—4日',
        subTitle:'英军突破德意军防线，隆美尔下令撤退',
        summary:'11月2日凌晨1时，英军发起"超级冲锋"行动。在360门火炮的火力掩护下，新西兰师和英第9装甲旅向突破口推进。英第9装甲旅付出了悲壮的牺牲——94辆坦克中74辆被击毁。但至11月4日，英军成功在德军防线上撕开一个12公里的缺口。意大利军的阿里埃特装甲师被包围歼灭。隆美尔在11月3日晚不顾希特勒"不胜利毋宁死"的命令，下令全面撤退2400公里至突尼斯。',
        details:[
          '11月2日凌晨1:00：超级冲锋行动开始',
          '英第9装甲旅（库里）奉命攻占Tel el-Aqqaqir的目标——他们的任务是【以装甲力量冲开突破口】',
          '第9旅在德军88mm反坦克炮火下损失惨重——94辆参战的谢尔曼和格兰特坦克仅20辆完好',
          '但步兵（新西兰第6旅、第151步兵旅）紧随其后成功突破了德军防线',
          '11月3日：隆美尔接到希特勒命令"不胜利毋宁死，不准后退一步"',
          '11月4日：英军全面突破。意大利阿里埃特装甲师全员战至最后一辆坦克，被全歼',
          '隆美尔决定抗命——下令全军向西撤退。非洲军司令部被英军坦克包围，冯·托马将军被俘'
        ],
        result:'德军和意军全面撤退。隆美尔率残部长途撤退2400公里至突尼斯。阿拉曼战役以英军的决定性胜利告终。丘吉尔说："在阿拉曼之前我们从未赢过一场战役；在阿拉曼之后我们从未输过。"',
        casualties:{red:'约13500人伤亡',blue:'约30000人伤亡被俘（含德军12000、意军18000）+约450辆坦克'} }
    ],

    timeline: [
      { date:'1942-10-23', title:'阿拉曼战役开始', description:'英军900门火炮齐射，蒙哥马利发起总攻', type:'battle' },
      { date:'1942-10-25', title:'隆美尔返回前线', description:'隆美尔从奥地利飞回北非组织防御', type:'milestone' },
      { date:'1942-11-02', title:'超级冲锋行动', description:'英军撕开德军防线12公里缺口', type:'battle' },
      { date:'1942-11-04', title:'隆美尔下令撤退', description:'不顾希特勒命令，全线向西撤退2400公里', type:'milestone' },
      { date:'1942-11-11', title:'战役结束', description:'英军收复马特鲁，阿拉曼战役胜利', type:'milestone' }
    ],

    relations: { people: ['montgomery','rommel','churchill'], techs: ['sherman','spitfire'] }
  },

  // ============================================================
  //  二十二、瓜达尔卡纳尔战役（1942.8.7—1943.2.9）
  // ============================================================
  guadalcanal: {
    type: 'war', id: 'guadalcanal',
    name: '瓜达尔卡纳尔战役',
    nameEn: 'Guadalcanal Campaign',
    era: '第二次世界大战 · 太平洋战场',
    front: 'pacific',
    dateRange: '1942年8月7日 — 1943年2月9日',
    summary: '瓜达尔卡纳尔战役是太平洋战场第一次大规模陆上反攻。美军在瓜岛登陆，与日军进行了长达6个月的岛屿争夺战。双方在丛林、海上和空中展开了残酷的消耗战。最终日军因补给断绝和兵力枯竭被迫撤退。此战彻底终结了日本在太平洋的扩张势头。',

    belligerents: {
      red: {
        name:'美国海军陆战队及陆军', shortName:'美军',
        commander:{ name:'尼米兹（太平洋舰队司令）', frontline:'范德格里夫特（陆战1师师长）、哈尔西（南太平洋战区司令）', remark:'美军犯了许多初战错误（海面控制不足、滩头补给混乱），但官兵的顽强意志弥补了指挥上的不足。哈尔西的激进风格极大地鼓舞了士气。' },
        strength:[
          {label:'总兵力',value:'约6万人（峰值）',detail:'先后投入海军陆战队第1师、第2师及陆军的多个步兵师'},
          {label:'海军',value:'多支特混舰队',detail:'含"企业"号、"萨拉托加"号等航母，但因瓜岛周围海域危险，航母通常只在白天作战'},
          {label:'飞机',value:'瓜岛亨德森机场',detail:'美军工兵在极其艰难的条件下修建了亨德森机场。控制这个机场是战役的关键'},
          {label:'优势',value:'情报+补给',detail:'美军破译日军密码。虽初期补给混乱，但总体优于日军的"鼠运输"'}
        ]
      },
      blue: {
        name:'日本陆军第17军及海军', shortName:'日军',
        commander:{ name:'百武晴吉（第17军司令）', frontline:'一木清直（第1次攻击）、川口清健（第2次攻击）、丸山政男（第3次攻击）', remark:'日军严重低估了美军在瓜岛的兵力。三次陆上攻势均因情报不准确、兵力不足和补给断绝而失败。海军的"东京特快"在夜间向瓜岛输送兵力和补给，但白天空袭使补给极其有限。' },
        strength:[
          {label:'总兵力',value:'约3.6万人',detail:'先后投入第17军各部队。因运输能力有限，每次只能分批送上岛'},
          {label:'海军',value:'联合舰队主力',detail:'含战列舰、巡洋舰、驱逐舰。但美军航母和亨德森机场的飞机严重威胁日军舰艇在瓜岛周围水域的生存'},
          {label:'补给',value:'"鼠运输"极端困难',detail:'日军用驱逐舰在夜间向瓜岛运送给养——称为"东京特快"。但美军掌握了白天空权，日军补给严重不足'},
          {label:'最大困境',value:'饥饿+疾病',detail:'日军称瓜岛为"饿岛"。士兵严重营养不良、疟疾流行。至战败时多数士兵已极度虚弱'}
        ]
      }
    },

    phases: [
      { id:'landing', title:'美军登陆与亨德森机场', date:'8月7日—9月12日',
        subTitle:'美军首次两栖反攻，抢占关键机场',
        summary:'1942年8月7日，美海军陆战队第1师在图拉吉岛和瓜达尔卡纳尔岛登陆。日军在岛上的工兵部队未作抵抗即逃入丛林。美军迅速占领了正在修建的机场——后命名为亨德森机场。日军立即作出反应：8月8日夜间在萨沃岛海战中击沉美军4艘重巡洋舰。此后日军开始向瓜岛运送兵力，企图夺回机场。',
        details:[
          '8月7日：美陆战1师约1.1万人在瓜岛和图拉吉岛登陆',
          '日军在岛上的工程部队约2200人（朝鲜劳工为主）未作抵抗退入丛林',
          '美军发现了正在修建的机场，8月12日完成修建——命名为亨德森机场',
          '8月8-9日：萨沃岛海战——日军三川军一中将的巡洋舰在夜战中击沉美军4艘重巡洋舰、伤1艘',
          '萨沃岛海战是美军在瓜岛战役初期最惨痛的海上失败——被称为"萨沃岛灾难"',
          '日军开始从拉包尔向瓜岛运送兵力。一木支队（约900人）率先在岛东登陆'
        ],
        result:'美军成功登陆并控制了关键机场。但萨沃岛海战的惨重损失使美军失去了对瓜岛周围海域的夜间控制权——日军此后可以在夜间自由运输。' },
      { id:'tenaru', title:'泰纳鲁河之战', date:'8月21日',
        subTitle:'日军第一次进攻，一木支队的覆灭',
        summary:'8月21日凌晨，一木清直大佐指挥约900名日军对泰纳鲁河口的美军阵地发起夜袭。一木认为美军只有约2000人（实际有约11000人），轻率发动了正面冲锋。日军在机枪和火炮的火网下伤亡极其惨重——约800人阵亡。一木大佐焚烧军旗后自杀。这是瓜岛战役中日军第一次失败的进攻。',
        details:[
          '8月18-19日：一木支队先头约900人乘驱逐舰在瓜岛东端登陆',
          '一木大佐根据低估的情报决定不等待后续部队到达即直接进攻',
          '8月21日凌晨1:30：日军在泰纳鲁河（美军称Ilu河）发起万岁冲锋',
          '美军在河对岸布置了密集的机枪阵地和37mm反坦克炮',
          '日军三次大规模冲锋均被击退——在河滩上留下了数百具尸体',
          '黎明后美军陆战队的轻型坦克从滩头展开扫荡——日军残部被坦克碾压',
          '一木在最后阵地焚烧军旗后自杀。整个支队约900人中仅约100人幸存',
          '这是美军在太平洋战场上第一次成功击退日军的陆地进攻'
        ],
        result:'一木支队被全歼。此次失败让百武晴吉认识到美军的兵力远超预期——他开始筹划更大规模的进攻。',
        casualties:{red:'约35人阵亡+75人受伤',blue:'约800人阵亡（全支队覆灭）'} },
      { id:'bloodyRidge', title:'血岭之战', date:'9月12日—14日',
        subTitle:'日军第二次进攻，川口支队的失败',
        summary:'百武晴吉派川口清健少将指挥约3000人从南面和东面向亨德森机场进攻。川口的计划是分三路夹击。但在丛林中行军极其艰难——重武器和火炮都无法跟上。9月12日夜日军发动总攻，在"血岭"（实际上是一个珊瑚礁山脊）上与美军展开激战。日军冲破了美军第一道防线，但最终被美军的炮兵火力和预备队反击击退。',
        details:[
          '川口支队约3000人在瓜岛登陆后向亨德森机场南侧的丛林行进',
          '日军在丛林中行军极度艰难——重型火炮和大量弹药被丢弃在丛林里',
          '9月12日夜间：日军对【血岭】（美军称 Edson Ridge）发起主攻',
          '美军陆战队第1空降营（突击队）在Edson中校指挥下死守山脊',
          '日军一度突破了美军防线，攻上山脊顶端',
          '美军用105mm榴弹炮在极其近的距离（约250米）向日军射击——炮手甚至没有时间设置引信',
          '黎明后美军的增援和炮火将日军赶下山脊',
          '日军损失惨重——川口支队约3000人中约850人阵亡'
        ],
        result:'川口支队被彻底击败，第二次进攻失败。2500名幸存者退入丛林后因疾病和饥饿进一步减员。百武晴吉决定亲自到瓜岛指挥下一次攻势。',
        casualties:{red:'约200人',blue:'约850人阵亡'} },
      { id:'starvation', title:'饥饿与撤退', date:'10月—1943年2月',
        subTitle:'日军第三次总攻失败，最终"撤"字',
        summary:'10月百武晴吉率第17军主力约2万人登陆瓜岛，发动了第三次总攻。10月24-26日夜日军大规模进攻，但再次被击退。此后日军在瓜岛陷入消耗战——补给断绝，士兵严重饥饿和疾病。海军"东京特快"无法满足数万日军的需求。1942年12月日军大本营最终决定从瓜岛撤退。1943年2月1-7日，日军在夜间用驱逐舰成功撤出约10600名幸存者——但约20000人已死亡。',
        details:[
          '10月13-14日：日军战列舰"金刚"和"榛名"用14英寸主炮轰击亨德森机场，一度使其瘫痪',
          '10月23-26日：日军第三次总攻。丸山政男指挥约7000人从南面进攻',
          '10月25日夜：日军第29联队对"血岭"再次冲锋——但面对美军加强后的防线再次失败',
          '日军一个联队指挥官须贺彦三郎在进攻中阵亡',
          '此后日军进入绝望的消耗战：每天死于饥饿和疟疾的日军士兵多达30-50人',
          '日军将瓜岛称为"饿岛"。士兵以草根、树皮、蜥蜴为食',
          '12月：日军大本营最终决定从瓜岛撤退——代号"撤"字行动',
          '1943年2月1-7日：用约20艘驱逐舰在夜间分三次撤出约10600名幸存者。约20000人未撤出——多数死于饥饿和疾病'
        ],
        result:'瓜达尔卡纳尔战役以日军的惨败告终。约31000名日军中约20000人死亡（大多数死于饥饿和疾病，而非战斗）。美军伤亡约5800人。这是日本陆军在太平洋战场上第一次大规模失败，彻底终结了日本的战略扩张。',
        casualties:{red:'约5800人伤亡',blue:'约20000人死亡（含饥饿疾病）+1000人被俘'} }
    ],

    timeline: [
      { date:'1942-08-07', title:'美军登陆瓜岛', description:'海军陆战队第1师登陆，占领亨德森机场', type:'battle' },
      { date:'1942-08-21', title:'泰纳鲁河之战', description:'一木支队全灭，日军第一次进攻失败', type:'battle' },
      { date:'1942-09-12', title:'血岭之战', description:'日军川口支队进攻失败', type:'battle' },
      { date:'1942-10-23', title:'日军第三次总攻', description:'丸山政男指挥7000人进攻，再次失败', type:'battle' },
      { date:'1942-12-31', title:'日本决定从瓜岛撤退', description:'大本营承认瓜岛战役失败', type:'milestone' },
      { date:'1943-02-09', title:'日军全部撤出', description:'瓜达尔卡纳尔战役结束', type:'milestone' }
    ],

    relations: { people: ['nimitz','yamamoto'], techs: ['zero','spitfire'] }
  },

  // ============================================================
  //  二十三、人物补充
  // ============================================================
  rommel: {
    type: 'person', id: 'rommel',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/b/b2/Bundesarchiv_Bild_183-2004-1214-501%2C_Generalfeldmarschall_Erwin_Rommel.jpg',
   name: '埃尔温·隆美尔',
    nameEn: 'Erwin Rommel',
    lifetime: '1891-1944',
    role: '德国陆军元帅，非洲军司令',
    summary: '隆美尔是二战中最著名的德军将领之一。1940年法国战役中指挥第7装甲师（"幽灵师"）。1941年任非洲军司令，在北非以灵活机动的战术赢得"沙漠之狐"称号。阿拉曼战役后撤退2400公里至突尼斯。参与诺曼底防御，1944年因卷入刺杀希特勒案被迫自杀。',
    biography: '隆美尔生于符腾堡州的知识分子家庭。1940年法国战役中第7装甲师推进速度惊人。1941年2月率非洲军抵达利比亚，在兵力劣势下多次击败英军。1942年6月攻占托布鲁克晋升元帅。阿拉曼战役后在希特勒下令不准撤退的情况下选择抗命撤退。1943年3月被调回欧洲。1944年负责B集团军群防守诺曼底——认为应将装甲师部署在滩头。7月17日遭盟军飞机扫射重伤。10月14日因涉嫌参与刺杀希特勒被希特勒勒令自杀——以获得家眷安全为条件。',
    relations: { participatedIn: ['elAlamein','normandy'] }
  },

  eisenhower: {
    type: 'person', id: 'eisenhower',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/a/a4/Dwight_D._Eisenhower%2C_official_Presidential_portrait.jpg',
   name: '德怀特·艾森豪威尔',
    nameEn: 'Dwight Eisenhower',
    lifetime: '1890-1969',
    role: '美国陆军五星上将，盟军最高统帅',
    summary: '二战中最卓越的盟军统帅之一。1942年指挥盟军在北非登陆。1944年任盟国远征军最高统帅，策划并指挥了诺曼底登陆——人类历史上规模最大的两栖作战。以卓越的协调能力和政治手腕著名的"军人政治家"。战后成为美国第34任总统。',
    biography: '艾森豪威尔生于德克萨斯州。1941年珍珠港事件后在参谋部负责战争计划。1942年被马歇尔任命指挥盟军在北非登陆。1943年指挥入侵西西里和意大利。1944年1月任盟国远征军最高统帅，协调美英法等多国军队实施诺曼底登陆。以超强的政治敏感性和联盟管理能力著称——"艾克知道如何让不同国家的将军们在一起工作"。1952年当选总统，结束了朝鲜战争。',
    relations: { participatedIn: ['normandy'] }
  },

  patton: {
    type: 'person', id: 'patton',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/8/84/George_S._Patton_1945.jpg',
   name: '乔治·巴顿',
    nameEn: 'George Patton',
    lifetime: '1885-1945',
    role: '美国陆军上将，装甲战专家',
    summary: '二战中最具争议性和传奇色彩的美军将领。北非战役中指挥第2军收复失地。1944年诺曼底登陆后指挥第3集团军横扫法国、突破阿登突出部、攻入德国本土。以激进的进攻风格和直率的性格著称——"战斗、长期战斗，即使只剩一条腿也要战斗到最后一刻"。',
    biography: '巴顿生于加利福尼亚军人世家。一战中即为坦克兵指挥官。二战中在卡萨布兰卡登陆后指挥第2军在突尼斯击败德军。1943年西西里战役中因掌掴事件被解职。1944年重返战场指挥第3集团军——从诺曼底突破到巴顿式进攻：每天推进100公里以上。1944年12月率部北上解围巴斯托涅（阿登战役）。1945年12月因车祸去世。其名言："战争很简单，直接、粗暴地击垮敌人的意志。"',
    relations: { participatedIn: ['normandy'] }
  },

  montgomery: {
    type: 'person', id: 'montgomery',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Bernard_Law_Montgomery_1945.jpg',
   name: '伯纳德·蒙哥马利',
    nameEn: 'Bernard Montgomery',
    lifetime: '1887-1976',
    role: '英国陆军元帅',
    summary: '二战中最著名的英军将领。1942年8月出任第8集团军司令，在阿拉曼战役中大败隆美尔，扭转了北非战局。随后指挥第8集团军参与西西里和意大利战役。诺曼底登陆中指挥盟军地面部队。以极端谨慎的作战风格著称——坚持在兵力物资绝对优势时才进攻。',
    biography: '蒙哥马利生于伦敦。1940年法国战役中任第3步兵师师长，在敦刻尔克撤退中表现突出。1942年8月接任第8集团军司令。阿拉曼战役中他的"不赢不战"哲学与隆美尔的"机动作战"形成鲜明对比——英军在绝对优势下才发动进攻。此后指挥第21集团军群在诺曼底、法莱斯、市场花园、突出部战役中作战。其与巴顿和艾森豪威尔的战术理念冲突是二战西线著名的故事。',
    relations: { participatedIn: ['elAlamein','normandy'] }
  },

  macarthur: {
    type: 'person', id: 'macarthur',
     avatar: 'https://upload.wikimedia.org/wikipedia/commons/6/61/Douglas_MacArthur_1945.jpg',
   name: '道格拉斯·麦克阿瑟',
    nameEn: 'Douglas MacArthur',
    lifetime: '1880-1964',
    role: '美国陆军五星上将',
    summary: '太平洋战场的盟军最高统帅。1942年从菲律宾撤退时发誓"I shall return"。此后指挥西南太平洋战区的"蛙跳"作战，相继收复新几内亚、菲律宾、莱特岛。1945年9月2日在密苏里号上接受日本投降。战后主导日本战后改革。',
    biography: '麦克阿瑟生于阿肯色州军人世家。美国最年轻的陆军参谋长（1930-1935）。1941年任远东美军司令。1942年日军进攻菲律宾时，罗斯福命令他撤离至澳大利亚。1944年10月率军重返菲律宾（莱特湾登陆）。1945年8月被杜鲁门任命为盟军最高司令官，主持日本战后改革——制定日本宪法（和平宪法第9条）。1950年韩战爆发后因与杜鲁门争吵被解职。',
    relations: { participatedIn: ['midway'] }
  },

  // ============================================================
  //  二十四、技术装备补充
  // ============================================================
  sherman: {
    type: 'tech', id: 'sherman',
    name: '谢尔曼中型坦克',
    nameEn: 'M4 Sherman',
    category: '装甲战斗车辆',
    era: '第二次世界大战',
    summary: '谢尔曼是二战中美军的主力中型坦克，也是盟军数量最多的坦克。在北非（阿拉曼）、意大利、诺曼底、西欧和太平洋战场上广泛使用。虽然在火力和装甲上不如德军虎式和豹式，但可靠性高、生产性好、维修方便——总产量约49000辆。通过数量优势和快速改进（"谢尔曼升级"）弥补了性能差距。',
    description: '谢尔曼由美国多家工厂同时生产，1942年首次参战（阿拉曼战役）。装备75mm或76mm火炮。最大特色是极高的可靠性和可生产性——谢尔曼的发动机故障率远低于德军坦克。谢尔曼也被称为"朗森打火机"——因为早期型号的弹药在命中后容易起火。此后美军在中后期型号中引入了湿式弹药储存（弹药外包水套），显著降低了起火概率。在太平洋战场，谢尔曼的75mm炮足以击穿日军坦克。在欧洲战场面对虎式和豹式时，谢尔曼必须依靠数量优势和战术配合（如谢尔曼群从侧面包抄）。各种改进型号超过50种。',
    counterTo: ['tiger'],
    relations: { appliedIn: ['elAlamein','normandy'] }
  },

  hurricane: {
    type: 'tech', id: 'hurricane',
    name: '飓风式战斗机',
    nameEn: 'Hawker Hurricane',
    category: '军用飞机',
    era: '第二次世界大战',
    summary: '飓风式是不列颠之战中英军的功勋战机。虽然比喷火式性能逊色，但它是英国空军的"主力"——在不列颠之战中飓风式的战绩占英军击落总数的约60%。结构坚固、维修方便、火力强大（8挺机枪），特别适合攻击德军轰炸机。后来的型号可携带炸弹和火箭弹成为战斗轰炸机。',
    description: '飓风式由霍克飞机公司设计（设计师西尼·卡姆），1935年首飞。采用传统的帆布蒙皮钢构机身和固定起落架收放设计，技术上不如喷火式的全金属应力蒙皮和椭圆翼先进。但飓风的优势是结构简单可靠、易于维修、易于大量生产——且对机枪射击的稳定性极佳，是理想的轰炸截击机。在不列颠之战中，飓风被分配攻击德军的轰炸机，而喷火负责迎战Bf-109护航战斗机。1941年后飓风转为战斗轰炸机，在北非（阿拉曼）、马耳他、苏联和远东服役。总产量约14500架。',
    relations: { appliedIn: ['britain','elAlamein'] }
  },

  hellcat: {
    type: 'tech', id: 'hellcat',
    name: 'F6F地狱猫舰载战斗机',
    nameEn: 'Grumman F6F Hellcat',
    category: '军用飞机',
    era: '第二次世界大战',
    summary: '地狱猫是二战中最成功的舰载战斗机，也是美国海军在太平洋战场的决定性空中优势武器。专门为击败零式战斗机而设计的"零式杀手"——在各方面性能上全面压倒了零式：速度快、火力猛、装甲厚、结构坚固。1943年底服役后在太平洋战场取得了令人震惊的19:1的交换比（击落约5200架日机，自身仅损失270架）。',
    description: '地狱猫由格鲁曼公司设计，1942年6月首飞，1943年9月首次参战。装备普惠R-2800双黄蜂发动机（2000马力），最高速度约610km/h。武备为6挺.50口径机枪。与零式相比：地狱猫更重、更快、更能承受攻击——飞行员往往报告"它被打得千疮百孔还能飞回来"。驾驶舱高度装甲化、自密封油箱。地狱猫的战术也很简单：利用速度和能量优势进行俯冲—拉起的能量战（B&Z），避免与零式进行低速缠斗。地狱猫共生产约12200架。',
    counterTo: ['zero'],
    relations: { appliedIn: ['midway'] }
  },

  mustang: {
    type: 'tech', id: 'mustang',
    name: 'P-51野马战斗机',
    nameEn: 'North American P-51 Mustang',
    category: '军用飞机',
    era: '第二次世界大战',
    summary: 'P-51野马是二战中综合性能最优异的战斗机之一，被许多人认为是二战最佳螺旋桨战斗机。特别是装备劳斯莱斯梅林发动机后的P-51D型，航程超过2000公里——可以从英国起飞全程护航美军轰炸机至柏林再返回。它的出现彻底改变了盟军对德战略轰炸的面貌，使德军空军在1944年春夏被彻底歼灭。',
    description: '野马由北美航空公司设计，1940年首飞。最初因发动机性能不佳未被重视。1942年英国将野马改装劳斯莱斯梅林61发动机——性能发生了质的飞跃，在高空速度和爬升方面超越了Bf-109和Fw-190。P-51D型装备6挺.50机枪，可携带副油箱的航程扩展至3200公里——可以深入德国腹地全程护航轰炸机。1944年"大礼拜"轰炸起，P-51开始大规模出现在德国上空。德国空军称P-51为"小臭鼠"。P-51是美国空军在二战中击落敌机数量最多的战斗机（约4950架）。战后还在韩战中服役。总产量约15500架。',
    counterTo: ['fw190'],
    relations: { appliedIn: ['britain'] }
  },

  // ============================================================
  //  二十五、历史趣闻
  // ============================================================
  funFacts: {
    type: 'topic', id: 'funFacts',
    name: '历史趣闻',
    era: '趣闻无年代限制',
    summary: '历史不只有金戈铁马和宏大叙事——还有很多让人意外的小故事。这里收集了一些有趣的边角料，帮助你从另一个角度理解历史。',
    description: '历史趣闻不是为了消解历史的严肃性，而是为了让我们看到——历史是由活生生的人创造的，再伟大的事件背后都有偶然的细节和可笑的小插曲。',

    timeline: [
      { date:'1940-05', title:'"幽灵师"的由来', description:'隆美尔在法国战役中指挥的第7装甲师推进速度太快，连德军总参谋部都经常不知道它的位置，被德军自己称为"幽灵师"。该师在六周内俘虏了约10万名盟军士兵，自身仅损失约600人。', type:'milestone' },
      { date:'1941-06', title:'88mm炮的跨界人生', description:'德军88mm高射炮最初是打飞机的，但在北非和东线被广泛用于反坦克。隆美尔曾感叹："给88炮一辆坦克的时间，它就能干掉三辆谢尔曼。"88炮是二战中最著名的"跨界"武器。', type:'milestone' },
      { date:'1942-06-04', title:'"命运的五分钟"——发现日军舰队的不是军人是侦察兵', description:'中途岛战役中，美军俯冲轰炸机群的指挥官麦克拉斯基中校在燃料不足时做了一个关键决定——继续向北搜索。他发现了日军"雪风"号驱逐舰的白色航迹，沿着它找到了日军航母舰队。他的SBD-2无畏式轰炸机的燃油在返航时几乎耗尽。', type:'milestone' },
      { date:'1929-10', title:'大萧条时期的奇特就业——"给别的失业者留机会"', description:'1929年华尔街大崩盘后，美国失业率高达25%。一个广为流传的故事：大萧条时，纽约的失业工人在街上卖苹果（每人每天卖掉约40个苹果可以赚到勉强糊口的钱）。苹果小贩成了大萧条的象征性画面之一。', type:'milestone' },
      { date:'1935-05', title:'"雄关漫道真如铁"——来自一场意想不到的战斗', description:'毛泽东词《忆秦娥·娄山关》中"雄关漫道真如铁，而今迈步从头越"是在1935年2月28日娄山关大捷后所作。有趣的是，红军在长征初期损失惨重，这是长征以来第一次大的胜利——于是有了这首词。', type:'milestone' },
      { date:'1940-08', title:'不列颠之战中的"坠机捡命"', description:'不列颠之战期间的英国飞行员如果被击落，往往跳伞后第二天就能回到自己的部队继续作战——因为他们是在本国领土上作战。而德国飞行员跳伞后就成了战俘。这种"主场优势"是英军在不列颠之战中的关键优势之一。据统计，约1200名英军飞行员跳伞后重返战斗。', type:'milestone' },
      { date:'1943-01-31', title:'保卢斯的"元帅肩章"——希特勒的致命晋升', description:'1943年1月30日，希特勒将保卢斯晋升为元帅。当时德国的传统是"没有德国元帅被俘"。希特勒的潜台词非常明确——你应该自杀。但保卢斯选择了投降。据说希特勒得知后暴怒，说"他本可以保全自己名声的"。保卢斯成为德国历史上第一位向敌军投降的元帅。', type:'milestone' },
      { date:'1944-06-06', title:'D-Day推迟的24小时——一次天气预报改变了历史', description:'诺曼底登陆原定1944年6月5日。但盟军气象部门预报6月5日英吉利海峡将有大风暴雨。艾森豪威尔冒雨推迟24小时——这是一个极其艰难的决定。6月6日天气虽仍不理想（多云、有风），但足以执行登陆。如果推迟到6月7日或更晚，登陆将错过潮汐窗口，整个计划可能推迟数周。', type:'milestone' },
      { date:'1944-08-25', title:'巴黎没有被炸毁的真实原因', description:'希特勒在盟军解放巴黎前下令炸毁巴黎——"巴黎不能落入敌手，除非变成一堆废墟"。负责执行命令的德军城防司令肖尔蒂茨将军决定抗命。他后来在回忆录中说："如果我炸了巴黎，历史将判我一辈子。"肖尔蒂茨的故事被改编成了多部电影和书籍。', type:'milestone' },
      { date:'1941-11-07', title:'红场阅兵——部队直接开赴前线的奇观', description:'1941年11月7日，德军已经推进到距莫斯科仅100-150公里。斯大林照常在红场举行十月革命阅兵。受阅部队实弹上膛，经过列宁墓后直接开赴前线。这次阅兵被公认为世界军事史上最能提振士气的阅兵之一。', type:'milestone' }
    ]
  },

  // ============================================================
  //  二十六、文艺复兴（14—17世纪）
  // ============================================================
  renaissance: {
    type: 'topic', id: 'renaissance',
    name: '文艺复兴',
    era: '14世纪 — 17世纪',
    summary: '文艺复兴是欧洲从中世纪走向近代的思想文化运动，起源于14世纪的佛罗伦萨，以"人文主义"为核心，重新发现古希腊罗马文化。达芬奇、米开朗基罗、拉斐尔等大师的创作标志着艺术的巅峰。同时推动了科学革命和宗教改革。文艺复兴在16世纪达到全盛，17世纪逐渐过渡到巴洛克时代。',
    description: '文艺复兴（Renaissance，意为"重生"）标志着欧洲从中世纪向近代的转型。它以意大利城邦（佛罗伦萨、威尼斯、米兰）为中心，在艺术、科学、政治、宗教等各个领域产生了深远影响。美第奇家族的银行财富为文艺复兴提供了经济基础。古腾堡印刷术（约1450年）使知识传播速度空前加快。文艺复兴的人文主义精神直接催生了宗教改革和启蒙运动。',

    timeline: [
      { date:'约1300年', title:'文艺复兴萌芽', description:'但丁（《神曲》）、彼特拉克、薄伽丘（《十日谈》）等早期人文主义者活跃于佛罗伦萨', type:'milestone' },
      { date:'1337年', title:'百年战争开始', description:'英法百年战争（至1453年），民族国家意识觉醒', type:'war' },
      { date:'1397年', title:'美第奇银行崛起', description:'乔瓦尼·德·美第奇在佛罗伦萨创立美第奇银行，后成为欧洲最富有的家族，赞助文艺复兴', type:'milestone' },
      { date:'1434年', title:'美第奇家族掌权佛罗伦萨', description:'科西莫·德·美第奇成为佛罗伦萨的实际统治者，大力赞助艺术和学术', type:'milestone' },
      { date:'约1450年', title:'古腾堡印刷术', description:'古腾堡在欧洲发明活字印刷术，知识的复制和传播成本革命性下降', type:'milestone' },
      { date:'1453年', title:'君士坦丁堡陷落', description:'奥斯曼帝国攻陷君士坦丁堡，大量希腊学者携带古典文献逃往意大利，推动文艺复兴', type:'milestone' },
      { date:'1469年', title:'洛伦佐·德·美第奇掌权', description:'洛伦佐被称为"豪华者"，文艺复兴全盛时期的推动者，赞助了达芬奇和米开朗基罗', type:'milestone' },
      { date:'1492年', title:'哥伦布到达美洲', description:'新大陆的发现，欧洲视野从地中海转向大西洋', type:'milestone' },
      { date:'1495年', title:'达芬奇《最后的晚餐》', description:'达芬奇在米兰完成《最后的晚餐》，文艺复兴艺术的巅峰之作之一', type:'milestone' },
      { date:'1503年', title:'蒙娜丽莎', description:'达芬奇开始创作《蒙娜丽莎》，世界最著名的画作', type:'milestone' },
      { date:'1508年', title:'西斯廷礼拜堂天顶画', description:'米开朗基罗受教皇尤利乌斯二世委托绘制西斯廷天顶画（创世纪），历时4年', type:'milestone' },
      { date:'1517年', title:'马丁路德宗教改革', description:'路德发表九十五条论纲，宗教改革开始。文艺复兴的人文精神催生了对教会权威的挑战', type:'milestone' },
      { date:'1527年', title:'罗马之劫', description:'神圣罗马帝国军队洗劫罗马，意大利文艺复兴由盛转衰', type:'milestone' },
      { date:'1543年', title:'哥白尼《天体运行论》', description:'日心说的提出标志着科学革命的开始。科学革命是文艺复兴的直接产物', type:'milestone' },
      { date:'1564年', title:'莎士比亚出生', description:'英国文艺复兴的代表人物。文艺复兴从意大利扩展到整个欧洲', type:'milestone' },
      { date:'约1600年', title:'巴洛克时代开始', description:'文艺复兴逐渐过渡到巴洛克风格，欧洲进入近代早期', type:'milestone' }
    ],
    relations: { people: ['roosevelt'], techs: ['b17'] }
  },

  // ============================================================
  //  二十七、大航海时代（15—17世纪）
  // ============================================================
  ageOfDiscovery: {
    type: 'topic', id: 'ageOfDiscovery',
    name: '大航海时代',
    era: '15世纪 — 17世纪',
    summary: '大航海时代是欧洲国家通过海洋探索开辟新航路、建立殖民帝国的时代。葡萄牙和西班牙率先出发——达伽马到达印度、哥伦布"发现"美洲、麦哲伦环球航行。随后荷兰、英国、法国加入竞争。大航海时代深刻改变了全球格局：美洲的殖民化、跨大西洋奴隶贸易、全球贸易网络的建立、欧洲列强的崛起。',
    description: '大航海时代（Age of Discovery，又称地理大发现）的发端于15世纪末。葡萄牙王子亨利航海家组织沿非洲西海岸南下。1488年迪亚士到达好望角。1492年哥伦布横渡大西洋。1498年达伽马到达印度。1519-1522年麦哲伦船队完成第一次环球航行。此后荷兰东印度公司（1602年）、英国东印度公司（1600年）建立了连接欧亚美三大洲的全球贸易网络。大航海时代的直接后果是欧洲列强的全球殖民和世界市场的形成，也导致了美洲原住民文明的毁灭和大量非洲人口被贩卖为奴隶。',

    timeline: [
      { date:'1415年', title:'葡萄牙占领休达', description:'葡萄牙占领北非休达，标志着欧洲海外扩张的开始', type:'milestone' },
      { date:'1419年', title:'亨利航海家赞助探险', description:'葡萄牙亨利王子在萨格里什设立航海学校，组织沿非洲西海岸的探险', type:'milestone' },
      { date:'1488年', title:'迪亚士到达好望角', description:'葡萄牙航海家巴尔托洛梅乌·迪亚士到达非洲最南端（好望角）', type:'milestone' },
      { date:'1492年', title:'哥伦布到达美洲', description:'克里斯托弗·哥伦布在西班牙王室资助下横渡大西洋，到达巴哈马群岛', type:'milestone' },
      { date:'1494年', title:'托尔德西里亚斯条约', description:'教皇仲裁西班牙和葡萄牙瓜分世界——以佛得角以西370里格为界', type:'milestone' },
      { date:'1498年', title:'达伽马到达印度', description:'瓦斯科·达·伽马绕过好望角到达印度卡利卡特，开辟欧印新航路', type:'milestone' },
      { date:'1500年', title:'卡布拉尔到达巴西', description:'葡萄牙人佩德罗·卡布拉尔到达巴西，南美洲成为葡萄牙殖民地', type:'milestone' },
      { date:'1519年', title:'麦哲伦环球航行出发', description:'费迪南德·麦哲伦在西班牙资助下向西寻找通往香料群岛的航线', type:'milestone' },
      { date:'1521年', title:'麦哲伦到达菲律宾', description:'麦哲伦到达菲律宾群岛，在麦克坦岛被当地人杀死。船队继续西行', type:'milestone' },
      { date:'1522年', title:'首次环球航行完成', description:'"维多利亚"号返回西班牙，完成人类历史上第一次环球航行。出发时的237人中仅18人生还', type:'milestone' },
      { date:'1600年', title:'英国东印度公司成立', description:'英国东印度公司获女王特许状，垄断对印度和东方的贸易', type:'milestone' },
      { date:'1602年', title:'荷兰东印度公司成立', description:'世界第一家股份制公司——荷兰东印度公司（VOC）成立，在东南亚建立殖民网络', type:'milestone' },
      { date:'1619年', title:'第一批非洲奴隶到达北美', description:'首批约20名非洲奴隶被运抵英属弗吉尼亚殖民地，跨大西洋奴隶贸易的早期标志', type:'milestone' },
      { date:'约1650年', title:'荷兰海上霸权巅峰', description:'荷兰拥有世界约一半的商船队，被称为"海上马车夫"', type:'milestone' }
    ],
    relations: { people: ['roosevelt'] }
  },

  // ============================================================
  //  二十八、第一次世界大战（1914—1918）
  // ============================================================
  worldWarI: {
    type: 'topic', id: 'worldWarI',
    name: '第一次世界大战',
    era: '1914年 — 1918年',
    summary: '第一次世界大战是欧洲列强之间因帝国主义矛盾、民族主义、同盟体系全面爆发的大规模战争。以奥匈帝国皇储斐迪南大公被刺杀为导火索。协约国（英法俄）对阵同盟国（德奥土保）。战争以堑壕战、机枪、毒气为特征，约1600万人死亡。战后凡尔赛体系的重建埋下了二战爆发的种子。',
    description: '一战（The Great War）是人类历史上第一场工业化总体战。1914年7月28日奥匈帝国对塞尔维亚宣战后，同盟体系迅速将战争扩大为全欧冲突。西线的马恩河战役后战争陷入堑壕对峙——从北海到瑞士边境的堑壕网长达700公里。索姆河战役（1916年）一天内英军阵亡近6万人。1917年美国参战、俄国爆发革命。1918年11月11日德国投降。一战摧毁了四个帝国（德意志、奥匈、奥斯曼、俄罗斯），塑造了现代中东格局，也为二战埋下伏笔。',

    timeline: [
      { date:'1914-06-28', title:'萨拉热窝刺杀', description:'奥匈皇储斐迪南大公在萨拉热窝被塞尔维亚民族主义者普林西普刺杀', type:'milestone' },
      { date:'1914-07-28', title:'奥匈对塞尔维亚宣战', description:'奥匈帝国以此为借口对塞尔维亚宣战。同盟体系启动——德国支持奥匈，俄国支持塞尔维亚', type:'war' },
      { date:'1914-08-01', title:'德国对俄国宣战', description:'德国按施里芬计划对俄宣战。随后进攻法国（经比利时），英国对德宣战', type:'war' },
      { date:'1914-09-05', title:'马恩河战役', description:'德军推进至巴黎郊外，被英法联军在马恩河畔阻挡。施里芬计划失败，西线转入堑壕战', type:'war' },
      { date:'1915-04-22', title:'伊普尔毒气战', description:'德军在伊普尔首次大规模使用氯气。化学武器从此成为一战的恐怖象征', type:'war' },
      { date:'1915-04-25', title:'加里波利登陆', description:'英法联军在土耳其加里波利半岛登陆，企图打通达达尼尔海峡，遭惨重失败', type:'war' },
      { date:'1916-02-21', title:'凡尔登战役', description:'德军进攻凡尔登要塞，法军"他们不会通过"抵抗。双方死亡约30万人——"凡尔登绞肉机"', type:'war' },
      { date:'1916-07-01', title:'索姆河战役', description:'英法联军在索姆河进攻。第一天英军阵亡近6万人——英军史上最惨痛的一天。坦克首次投入战场', type:'war' },
      { date:'1917-04-06', title:'美国对德宣战', description:'德国恢复无限制潜艇战后美国加入协约国，为战争注入了决定性的工业力量', type:'milestone' },
      { date:'1917-11-07', title:'俄国十月革命', description:'布尔什维克夺取政权。1918年3月苏俄与德国签订《布列斯特-立托夫斯克和约》退出战争', type:'milestone' },
      { date:'1918-03-21', title:'德国春季攻势', description:'德国利用东线结束的兵力优势发动最后一次大规模西线攻势，推进至马恩河但未能突破', type:'war' },
      { date:'1918-11-11', title:'停战协定签署', description:'德国在贡比涅森林签署停战协定。一战结束。约1600万人死亡', type:'milestone' }
    ],
    relations: { people: ['roosevelt','churchill'] }
  },

  // ============================================================
  //  二十九、冷战（1947—1991）
  // ============================================================
  coldWar: {
    type: 'topic', id: 'coldWar',
    name: '冷战',
    era: '1947年 — 1991年',
    summary: '冷战是二战后以美国为首的西方阵营和以苏联为首的东方阵营之间的全球性对抗。以意识形态对立、核军备竞赛、代理人战争为特征。柏林封锁、朝鲜战争、古巴导弹危机、越南战争、阿富汗战争是冷战的标志性事件。1989年苏联东欧剧变，1991年苏联解体，冷战结束。',
    description: '冷战（Cold War）虽称"战"但并未爆发美苏之间的直接大规模军事冲突，而是以代理人的形式在全球各地展开。1947年杜鲁门主义和马歇尔计划标志着遏制政策的开始。北约（1949年）和华约（1955年）两大军事集团对峙。核武器的发展使"相互保证毁灭"（MAD）成为维持和平的恐怖平衡。1962年古巴导弹危机是冷战最危险的时刻——人类距离核战争仅一步之遥。1985年戈尔巴乔夫上台后推行改革，1989年柏林墙倒塌，1991年12月苏联解体，冷战结束。',

    timeline: [
      { date:'1946-03-05', title:'铁幕演说', description:'丘吉尔在富尔顿发表演说"从波罗的海的什切青到亚得里亚海的的里雅斯特，一道铁幕横跨欧洲大陆"', type:'milestone' },
      { date:'1947-03-12', title:'杜鲁门主义', description:'美国宣布对希腊和土耳其提供援助，遏制共产主义扩张——冷战开始的标志', type:'milestone' },
      { date:'1947-06-05', title:'马歇尔计划', description:'美国提出"欧洲复兴计划"（马歇尔计划），向西欧提供约130亿美元经济援助', type:'milestone' },
      { date:'1948-06-24', title:'柏林封锁', description:'苏联封锁西柏林的所有陆路通道。美英发起柏林空运，持续11个月，运送约230万吨物资', type:'milestone' },
      { date:'1949-04-04', title:'北约成立', description:'美加英法等12国签署《北大西洋公约》，建立集体防御体系', type:'milestone' },
      { date:'1949-08-29', title:'苏联首次核试验', description:'苏联成功试爆第一颗原子弹，美苏核垄断被打破，核军备竞赛开始', type:'milestone' },
      { date:'1949-10-01', title:'新中国成立', description:'中华人民共和国成立，冷战在亚洲的格局发生重大变化', type:'milestone' },
      { date:'1950-06-25', title:'朝鲜战争爆发', description:'朝鲜人民军越过三八线南下。美国率联合国军介入，冷战在亚洲首次"热战"。1953年停战', type:'war' },
      { date:'1955-05-14', title:'华约成立', description:'苏联与东欧七国签署《华沙条约》，与北约形成两大军事集团对峙', type:'milestone' },
      { date:'1957-10-04', title:'斯普特尼克1号', description:'苏联发射世界第一颗人造卫星，太空竞赛开始', type:'milestone' },
      { date:'1961-04-12', title:'加加林进入太空', description:'苏联宇航员加加林成为第一个进入太空的人类，美苏太空竞赛白热化', type:'milestone' },
      { date:'1961-08-13', title:'柏林墙修建', description:'东德开始修建柏林墙，冷战的物理象征', type:'milestone' },
      { date:'1962-10-16', title:'古巴导弹危机', description:'美国发现苏联在古巴部署中程核导弹。人类最接近核战争的13天。赫鲁晓夫最终撤回导弹', type:'milestone' },
      { date:'1969-07-20', title:'阿波罗11号登月', description:'美国宇航员阿姆斯特朗登月——"个人的一小步，人类的一大步"', type:'milestone' },
      { date:'1979-12-24', title:'苏联入侵阿富汗', description:'苏联出兵阿富汗，陷入十年战争，被称为"苏联的越南"', type:'war' },
      { date:'1985-03-11', title:'戈尔巴乔夫上台', description:'戈尔巴乔夫推行改革（公开性、新思维），冷战的转折点', type:'milestone' },
      { date:'1989-11-09', title:'柏林墙倒塌', description:'东德宣布开放柏林墙，两德统一进程启动。东欧剧变达到高潮', type:'milestone' },
      { date:'1991-12-25', title:'苏联解体', description:'戈尔巴乔夫宣布辞职，苏联正式解体。冷战结束', type:'milestone' }
    ],
    relations: { people: ['roosevelt','churchill','stalin'], techs: ['b17'] }
  },

  // ============================================================
  //  三十、抗日战争（1931—1945）
  // ============================================================
  sinoJapaneseWar: {
    type: 'topic', id: 'sinoJapaneseWar',
    name: '抗日战争',
    era: '1931年 — 1945年',
    summary: '抗日战争是中国人民抵抗日本帝国主义侵略的民族解放战争，也是第二次世界大战的重要组成部分。从1931年九一八事变开始，至1945年8月15日日本投降结束。中国战场牵制了日本陆军主力，为世界反法西斯战争作出了巨大贡献。抗战中中国军民伤亡超过3500万人，经济损失不计其数。',
    description: '抗日战争（亦称十四年抗战）经历了局部抗战（1931-1937）和全面抗战（1937-1945）两个阶段。1931年九一八事变后东北沦陷。1937年七七事变后全面抗战爆发——淞沪会战粉碎了日军"三个月灭亡中国"的狂妄计划；南京大屠杀（1937年12月）是日军最残暴的罪行。抗日战争期间国共第二次合作，形成了抗日民族统一战线。1945年8月6日和9日美国在广岛和长崎投下原子弹，日本于8月15日宣布投降。',

    timeline: [
      { date:'1931-09-18', title:'九一八事变', description:'日本关东军炸毁沈阳北郊柳条湖附近的南满铁路，诬陷中国军队。随后占领东北全境', type:'war' },
      { date:'1932-01-28', title:'一·二八淞沪抗战', description:'日军进攻上海，十九路军奋起抵抗。这是抗战初期的重要战斗', type:'war' },
      { date:'1935-12-09', title:'一二·九运动', description:'北平学生掀起抗日救亡运动，推动全国抗日高潮', type:'milestone' },
      { date:'1936-12-12', title:'西安事变', description:'张学良、杨虎城在西安扣留蒋介石，逼蒋抗日。事变和平解决，国共第二次合作初步形成', type:'milestone' },
      { date:'1937-07-07', title:'七七卢沟桥事变', description:'日军在卢沟桥附近演习时借口士兵失踪，进攻宛平城。全面抗战爆发', type:'war' },
      { date:'1937-08-13', title:'淞沪会战', description:'中国军队在淞沪地区与日军血战三个月，粉碎了日军"三个月灭亡中国"的妄想。中国伤亡约25万人', type:'war' },
      { date:'1937-12-13', title:'南京大屠杀', description:'日军攻陷南京后进行了长达六周的大屠杀，约30万中国平民和战俘惨遭杀害', type:'milestone' },
      { date:'1938-03-24', title:'台儿庄大捷', description:'李宗仁指挥中国军队在台儿庄歼灭日军约1万人，是全面抗战以来中国军队在正面战场的第一次重大胜利', type:'war' },
      { date:'1938-06-09', title:'花园口决堤', description:'国民党军队炸开黄河花园口大堤以阻止日军西进，造成黄泛区数十万人死亡', type:'milestone' },
      { date:'1938-10月', title:'武汉会战', description:'中国军队在武汉外围与日军激战四个多月。日军占领武汉但速战速决的战略彻底失败', type:'war' },
      { date:'1939-09月', title:'长沙会战', description:'中国军队在薛岳指挥下三次打退日军对长沙的进攻，"天炉战法"重创日军', type:'war' },
      { date:'1940-08月', title:'百团大战', description:'八路军在华北发动大规模破袭战，对日军交通线和据点进行全面攻击，参战兵力约40万', type:'war' },
      { date:'1941-12-08', title:'太平洋战争爆发', description:'日本偷袭珍珠港，美国对日宣战。中国战场与太平洋战场连为一体', type:'war' },
      { date:'1942-03月', title:'中国远征军入缅', description:'中国远征军进入缅甸协同英军作战，戴安澜将军英勇牺牲', type:'war' },
      { date:'1943-11月', title:'开罗会议', description:'中美英三国首脑在开罗会晤，明确战后日本须归还侵占的中国领土（台湾、澎湖列岛等）', type:'milestone' },
      { date:'1944-04月', title:'豫湘桂战役', description:'日军发动"一号作战"，打通大陆交通线。中国军队在河南、湖南、广西战场相继失利', type:'war' },
      { date:'1945-08-15', title:'日本宣布投降', description:'日本天皇裕仁广播《终战诏书》，宣布无条件投降。抗日战争胜利结束', type:'milestone' }
    ],
    relations: { people: ['mao','pengdehuai','linbiao','liubocheng','roosevelt','churchill'] }
  },

  // ============================================================
  //  二十九、第二次世界大战（1939—1945）
  // ============================================================
  ww2: {
    type: 'topic', id: 'ww2',
    name: '第二次世界大战',
    era: '1939年 — 1945年',
    summary: '第二次世界大战是人类历史上规模最大的全球战争，从1939年德国入侵波兰到1945年日本投降，波及超过60个国家和大部分海洋。轴心国（德意日）与同盟国（美英苏中）之间的全面对抗。出现了坦克闪击战、航母海战、战略轰炸、核武器等新型战争形态。总死亡约7000万—8500万人，是人类历史上最惨烈的战争。战后形成了美苏两极格局。',
    description: '二战通常以1939年9月1日德军入侵波兰为起点。1941年6月苏德战争爆发，12月太平洋战争爆发，战争真正成为全球性的。关键转折点包括斯大林格勒（1942-1943）、阿拉曼（1942）、库尔斯克（1943）、诺曼底登陆（1944）。德国的闪击战和日本的速决战失败后，同盟国转入全面反攻。原子弹、V-2火箭、雷达、密码破译等新技术深刻影响了战争进程。1945年5月德国投降、8月日本投降。战后纽伦堡审判和东京审判确立了战争罪和反人类罪的法律框架。联合国取代国际联盟。',
    timeline: [
      { date:'1939-09-01', title:'闪击波兰', description:'德军入侵波兰，英法对德宣战。第二次世界大战开始', type:'war' },
      { date:'1940-05-10', title:'法国战役', description:'德军绕过马奇诺防线攻入法国。6月法国投降。敦刻尔克大撤退', type:'war' },
      { date:'1940-07月', title:'不列颠之战', description:'德国空军对英国发起大规模空袭。英国皇家空军成功守卫本土，希特勒无限期推迟海狮计划', type:'war' },
      { date:'1941-06-22', title:'巴巴罗萨行动', description:'德国入侵苏联。苏德战争爆发，二战规模进一步扩大', type:'war' },
      { date:'1941-12-07', title:'偷袭珍珠港', description:'日本海军联合舰队偷袭珍珠港，美国正式对日德意宣战', type:'war' },
      { date:'1942-06月', title:'中途岛战役', description:'美国海军击败日本联合舰队，太平洋战争的转折点', type:'war' },
      { date:'1944-06-06', title:'诺曼底登陆', description:'盟军在诺曼底海滩登陆，开辟欧洲第二战场', type:'war' },
      { date:'1945-05-08', title:'德国投降', description:'德国签署无条件投降书。欧洲战场胜利日（VE Day）', type:'milestone' },
      { date:'1945-08-06', title:'广岛原子弹', description:'美国在日本广岛投下"小男孩"原子弹，三天后在长崎投下"胖子"', type:'war' },
      { date:'1945-09-02', title:'日本投降', description:'日本在密苏里号上签署投降书。第二次世界大战结束', type:'milestone' }
    ],
    relations: { people: ['stalin','zhukov','churchill','roosevelt','hitler','rommel','paulus','chuikov','eisenhower','patton','montgomery','macarthur','mao','pengdehuai'] }
  },

  // ============================================================
  //  三十一、罗马帝国
  // ============================================================
  romanEmpire: {
    type: 'topic', id: 'romanEmpire',
    name: '罗马帝国',
    era: '公元前27年 — 公元476年（西罗马帝国）',
    summary: '罗马帝国是古代世界最庞大、最持久的帝国之一。从奥古斯都建立元首制开始，到西罗马帝国灭亡，罗马在近五个世纪中统治了整个地中海世界。罗马的法律、语言、建筑、道路和行政管理对欧洲文明产生了不可磨灭的影响。帝国晚期戴克里先和君士坦丁的改革为帝国续命，但最终未能阻止西罗马的衰落。',
    description: '公元前27年屋大维被元老院授予"奥古斯都"称号，罗马从共和制进入帝国时代。罗马帝国在公元117年图拉真时期达到最大疆域，从不列颠到美索不达米亚，从莱茵河到撒哈拉。罗马的成就包括：罗马法（民法大全）——现代大陆法系的基础；拉丁语——演化出罗曼语族；道路系统——"条条大路通罗马"；混凝土拱顶建筑——万神殿至今屹立；基督教——从帝国禁教到国教。公元395年帝国分裂。476年西罗马帝国被日耳曼雇佣军首领奥多亚塞推翻。东罗马（拜占庭）帝国继续存在至1453年。',

    timeline: [
      { date:'前753年', title:'罗马建城（传说）', description:'罗慕路斯和勒莫建立罗马城——罗马的起源传说', type:'milestone' },
      { date:'前509年', title:'罗马共和国建立', description:'驱逐塔奎尼乌斯国王，罗马进入共和国时期', type:'milestone' },
      { date:'前264年', title:'布匿战争开始', description:'罗马与迦太基争夺地中海霸权的系列战争，持续至前146年', type:'war' },
      { date:'前44年', title:'凯撒遇刺', description:'尤利乌斯·凯撒被元老院刺杀，共和制走向终结', type:'milestone' },
      { date:'前31年', title:'亚克兴海战', description:'屋大维击败安东尼和克利奥帕特拉，结束罗马内战', type:'war' },
      { date:'前27年', title:'罗马帝国建立', description:'元老院授予屋大维"奥古斯都"称号，罗马共和国变身为罗马帝国', type:'milestone' },
      { date:'64年', title:'罗马大火', description:'罗马大火延烧六天。尼禄皇帝以此为由迫害基督徒', type:'milestone' },
      { date:'约100年', title:'罗马帝国全盛', description:'图拉真皇帝时期罗马疆域达到最大，从不列颠到美索不达米亚', type:'milestone' },
      { date:'212年', title:'卡拉卡拉敕令', description:'卡拉卡拉皇帝颁布敕令授予所有自由民罗马公民权', type:'milestone' },
      { date:'284年', title:'戴克里先改革', description:'戴克里先建立四帝共治制，分东西两部分治理帝国', type:'milestone' },
      { date:'313年', title:'米兰敕令', description:'君士坦丁大帝和李锡尼联合颁布敕令，基督教在罗马帝国合法化', type:'milestone' },
      { date:'330年', title:'君士坦丁堡建都', description:'君士坦丁大帝在新都君士坦丁堡（原拜占庭）建立陪都，帝国重心东移', type:'milestone' },
      { date:'395年', title:'罗马帝国分裂', description:'皇帝狄奥多西一世去世，帝国正式分为东西两部分', type:'milestone' },
      { date:'476年', title:'西罗马帝国灭亡', description:'日耳曼雇佣军首领奥多亚塞废黜末代皇帝罗慕路斯，西罗马帝国终结', type:'milestone' }
    ],
    relations: { people: [] }
  },

  // ============================================================
  //  三十二、清朝（1636—1912）
  // ============================================================
  qingDynasty: {
    type: 'topic', id: 'qingDynasty',
    name: '清朝',
    era: '1636年 — 1912年',
    summary: '清朝是中国最后一个封建王朝，由满族爱新觉罗氏建立。1644年清军入关取代明朝，到1912年宣统退位，国祚276年。康雍乾三朝达到鼎盛，疆域达1300万平方公里。19世纪中叶后，面对西方列强冲击和内部叛乱，洋务运动、戊戌变法和清末新政都未能挽救王朝覆灭。清朝在领土、人口、文化等方面奠定了现代中国的基础框架。',
    description: '1616年努尔哈赤建立后金，1636年皇太极改国号为清。1644年吴三桂引清兵入关，顺治帝迁都北京。康熙、雍正、乾隆三朝合称康雍乾盛世，人口增长至3亿。但闭关锁国政策使中国与世界拉开距离。1840年鸦片战争后，太平天国、第二次鸦片战争、甲午战争、八国联军侵华等一系列打击，迫使清政府签订大量不平等条约。1911年辛亥革命爆发，1912年2月12日宣统退位，清朝终结。',

    timeline: [
      { date:'1616年', title:'后金建立', description:'努尔哈赤统一女真各部，建立后金，定都赫图阿拉', type:'milestone' },
      { date:'1636年', title:'大清开国', description:'皇太极改国号为"大清"，清朝正式建立', type:'milestone' },
      { date:'1644年', title:'清军入关', description:'吴三桂引清兵入山海关。顺治帝迁都北京，开启清政府对全国的统治', type:'war' },
      { date:'1661-1722年', title:'康熙朝', description:'平定三藩、收复台湾、抗击沙俄、三征噶尔丹，奠定清朝鼎盛基础', type:'milestone' },
      { date:'1722-1735年', title:'雍正朝', description:'摊丁入亩、设立军机处、改土归流，加强中央集权', type:'milestone' },
      { date:'1735-1796年', title:'乾隆朝', description:'十全武功，编纂《四库全书》。清朝疆域达到最大', type:'milestone' },
      { date:'1840-1842年', title:'第一次鸦片战争', description:'清廷战败签订《南京条约》，割让香港岛，开放五口通商', type:'war' },
      { date:'1850-1864年', title:'太平天国运动', description:'历时14年，波及18省，清廷几乎灭亡', type:'war' },
      { date:'1861-1895年', title:'洋务运动', description:'李鸿章等人推行自强运动，建立江南制造局、北洋水师等', type:'milestone' },
      { date:'1894-1895年', title:'甲午战争', description:'北洋水师全军覆没。签订《马关条约》割让台湾', type:'war' },
      { date:'1898年', title:'戊戌变法', description:'光绪帝推行维新，103天后遭慈禧太后政变镇压', type:'milestone' },
      { date:'1900年', title:'八国联军侵华', description:'义和团运动引发八国联军入侵。次年签订《辛丑条约》赔款4.5亿两', type:'war' },
      { date:'1911-10-10', title:'辛亥革命', description:'武昌起义爆发，各省纷纷宣布独立', type:'war' },
      { date:'1912-02-12', title:'宣统退位', description:'隆裕太后颁布退位诏书，清朝终结，中国进入共和时代', type:'milestone' }
    ],
    relations: {}
  },

  // ============================================================
  //  三十三、古埃及
  // ============================================================
  ancientEgypt: {
    type: 'topic', id: 'ancientEgypt',
    name: '古埃及',
    era: '约公元前3100年 — 公元前332年',
    summary: '古埃及文明是人类最古老的文明之一，发源于尼罗河沿岸。以法老统治、金字塔建筑、象形文字和复杂的宗教体系闻名。历经三十个王朝延续了近三千年。公元前332年亚历山大大帝征服埃及，托勒密王朝开始。其建筑、艺术和宗教影响力至今可见。',
    description: '古埃及的历史分为古王国、中王国、新王国三个主要时期。古王国以金字塔建造闻名——胡夫金字塔是古代世界七大奇迹中唯一幸存者。新王国是帝国时代，图特摩斯三世将疆域扩展到幼发拉底河，拉美西斯二世建造了阿布辛贝神庙。宗教上崇拜多神，法老是神的化身。象形文字经过数千年才被罗塞塔石碑破译。托勒密王朝末代女王克利奥帕特拉七世与凯撒和安东尼的故事，是古埃及文明最后的华彩乐章。',

    timeline: [
      { date:'约前3100年', title:'上下埃及统一', description:'美尼斯统一上埃及和下埃及，建立第一王朝', type:'milestone' },
      { date:'约前2686年', title:'古王国开始', description:'法老左塞尔建造阶梯金字塔，金字塔时代开启', type:'milestone' },
      { date:'约前2580年', title:'胡夫大金字塔', description:'吉萨大金字塔——古代世界七大奇迹之一，高146.6米', type:'milestone' },
      { date:'约前1550年', title:'新王国开始', description:'埃及进入帝国时代，疆域扩张到努比亚', type:'milestone' },
      { date:'约前1279年', title:'拉美西斯二世', description:'拉美西斯大帝执政66年，建造阿布辛贝神庙', type:'milestone' },
      { date:'前332年', title:'亚历山大征服', description:'亚历山大大帝进入埃及，托勒密王朝开始', type:'war' },
      { date:'前30年', title:'埃及成为罗马行省', description:'克利奥帕特拉七世自杀，古埃及法老时代终结', type:'milestone' },
      { date:'1799年', title:'罗塞塔石碑发现', description:'商博良于1822年破译象形文字，现代埃及学诞生', type:'milestone' }
    ],
    relations: {}
  },

  // ============================================================
  //  三十四、拿破仑战争（1803—1815）
  // ============================================================
  napoleonicWars: {
    type: 'topic', id: 'napoleonicWars',
    name: '拿破仑战争',
    era: '1803年 — 1815年',
    summary: '拿破仑战争是拿破仑·波拿巴统治法国期间进行的系列战争，战场覆盖整个欧洲。拿破仑多次击败反法同盟，建立大帝国。但1812年征俄失败和1815年滑铁卢之战终结了拿破仑的霸业。战争深刻改变了欧洲政治版图，传播了民族主义和法典思想。',
    description: '拿破仑的军事天才在奥斯特里茨（1805年三皇会战）、耶拿（1806年）等战役中展露无遗。但西班牙游击战（1808年起）和1812年远征俄国成为转折点——六十万大军仅两万人生还。1813年莱比锡战役失败。1815年滑铁卢被威灵顿公爵彻底击败。战争总死亡人数约350万。拿破仑法典成为现代大陆法系的范本。',

    timeline: [
      { date:'1804-12-02', title:'拿破仑称帝', description:'拿破仑在巴黎圣母院加冕为法兰西皇帝', type:'milestone' },
      { date:'1805-12-02', title:'奥斯特里茨战役', description:'三皇会战——拿破仑击败俄奥联军，最辉煌的胜利', type:'war' },
      { date:'1812-05月', title:'征俄开始', description:'拿破仑率约60万大军入侵俄罗斯', type:'war' },
      { date:'1812-12月', title:'大撤退', description:'严寒和饥饿使大军几乎全军覆没，仅约两万人幸存', type:'milestone' },
      { date:'1813-10-16', title:'莱比锡战役', description:'民族大会战——反法同盟击败拿破仑', type:'war' },
      { date:'1815-06-18', title:'滑铁卢战役', description:'威灵顿和布吕歇尔击败拿破仑，战争画上句号', type:'war' }
    ],
    relations: {}
  }
};