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

    relations: { wars: ['chishui'] },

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

    relations: { belongs: ['ming'] },
    references: ['《中国工农红军长征史》军事科学出版社','《毛泽东军事文选》']
  },

  // ============================================================
  //  三、天王星计划 / 斯大林格勒战役
  // ============================================================
  stalingrad: {
    type: 'war',
    id: 'stalingrad',
    name: '斯大林格勒战役 / 天王星计划',
    nameEn: 'Battle of Stalingrad / Operation Uranus',
    era: '第二次世界大战 · 苏德战场',
    dateRange: '1942年7月17日 — 1943年2月2日',
    summary: '斯大林格勒战役是二战东线的根本转折点。德军第6集团军推进至伏尔加河畔，与苏军经历了半年的残酷巷战。1942年11月19日苏军发起"天王星"反攻，南北两路钳形夹击，11月23日在卡拉奇合围第6集团军约30万人。1943年2月2日被围德军投降。此后苏军转入战略反攻。',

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
        subTitle:'瓦图京突破罗马尼亚第3集团军',
        summary:'11月19日7时20分，西南方面军和顿河方面军发起80分钟炮火准备，随后总攻。罗马尼亚第3集团军迅速崩溃，苏军坦克向卡拉奇方向推进30-35公里。',
        details:['7:20 炮火准备（3500门火炮）','第5坦克集团军和第21集团军突击','北翼推进30-35公里','罗第3集团军基本失去战斗力'],
        result:'北翼突破成功',
        casualties:{red:'约3000',blue:'罗军约15000+德军约1000'} },
      { id:'uranus_south', title:'天王星·南翼突破', date:'1942年11月20日',
        subTitle:'叶廖缅科突破罗马尼亚第4集团军',
        summary:'斯大林格勒方面军从城南发起进攻，突破罗马尼亚第4集团军防线，第13机械化军北上，与北翼形成钳形。',
        details:['8:00 炮火准备','第57、51集团军突破防线','第13机械化军北上'],
        result:'南翼突破成功',
        casualties:{red:'约2500',blue:'罗军约12000'} },
      { id:'encircle', title:'合围完成', date:'1942年11月21日 — 23日',
        subTitle:'卡拉奇会师，30万德军被围',
        summary:'第26坦克军奇袭顿河大桥。11月23日16时南北两军在苏维埃农庄会师，合围第6集团军全部和第4装甲集团军一部共约30万人。希特勒命令保卢斯"坚守"。',
        details:['11月21日第26坦克军奇袭顿河大桥','11月22日保卢斯放弃突围机会','11月23日16时会师，合围圈封闭'],
        result:'30万轴心国军被围。保卢斯尚有突围机会但希特勒严令坚守',
        casualties:{blue:'约30万人被围（德军27万+罗军2.5万）'} }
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
      { date:'1942-06-28', title:'蓝色方案开始', description:'德军夏季攻势', type:'milestone' },
      { date:'1942-09-13', title:'斯大林格勒巷战开始', description:'德军攻入市区', type:'battle' },
      { date:'1942-11-19', title:'天王星·北翼', description:'西南方面军突破', type:'battle' },
      { date:'1942-11-20', title:'天王星·南翼', description:'斯大林格勒方面军突破', type:'battle' },
      { date:'1942-11-23', title:'合围完成', description:'30万轴心国军被围', type:'milestone' },
      { date:'1943-01-31', title:'保卢斯投降', description:'第6集团军覆灭', type:'milestone' },
      { date:'1943-02-02', title:'战役结束', description:'轴心国损失约150万人', type:'milestone' }
    ],

    relations: { people: ['zhukov','paulus','chuikov','manstein'], techs: ['t34','katyusha','stuka'], leadsTo: ['kursk'] },
    references: ['David Glantz "Stalingrad"','Antony Beevor "Stalingrad"','朱可夫回忆录']
  },

  // ============================================================
  //  四、莫斯科战役
  // ============================================================
  moscow: {
    type: 'war', id: 'moscow',
    name: '莫斯科战役',
    nameEn: 'Battle of Moscow',
    era: '第二次世界大战 · 苏德战场',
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
    relations: { appliedIn: ['moscow','stalingrad','kursk'] }
  },

  tiger: {
    type: 'tech', id: 'tiger',
    name: '虎式重型坦克',
    category: '装甲战斗车辆',
    era: '第二次世界大战',
    summary: '二战中最令人生畏的重型坦克。88mm火炮可在2000米外击穿任何盟军坦克。正面装甲100mm。但超重（57吨）、机械故障多、产量仅1347辆。防御性武器的最佳体现。',
    description: '亨舍尔公司生产，1942年8月首次参战。88mm KwK 36 L/56火炮源自88mm高射炮。正面100mm侧后80mm装甲。缺点：油耗极高、机动性差、生产慢。库尔斯克战役中表现突出但数量太少无法改变战局。对付虎式最有效的是从侧面攻击或使用空中力量。',
    relations: { appliedIn: ['kursk','stalingrad'] }
  },

  panther: {
    type: 'tech', id: 'panther',
    name: '豹式中型坦克',
    category: '装甲战斗车辆',
    era: '第二次世界大战',
    summary: '德国为应对T-34研制的"T-34杀手"。倾斜装甲（80mm/55°）和长身管75mm炮使其火力装甲超越T-34/76。首次参战在库尔斯克（200辆），但机械故障严重。后期型号解决可靠性问题后被认为是二战综合最佳中型坦克，总产约6000辆。',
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
    relations: { appliedIn: ['moscow','stalingrad','kursk'] }
  },

  fw190: {
    type: 'tech', id: 'fw190',
    name: 'Fw-190"百舌鸟"战斗机',
    category: '军用飞机',
    era: '第二次世界大战',
    summary: '1941年出现的性能优于Bf-109的新型战斗机。火力猛、装甲厚、坚固耐用。在库尔斯克与Bf-109共同对抗苏军新式战斗机。总产超20000架。',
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
  }
};