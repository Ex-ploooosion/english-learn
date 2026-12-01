/* 英语图文课 · 随堂闯关题库
 * 结构：window.QUIZZES[课程 id] = [ 关, 关 ... ]
 * 每关 3 步；每步 3 个选项，其中恰好 1 个 ok，另外 2 个带 why（点错时显示原因）。
 * 正确项可带 tip，作为通关这一小步的补充说明。
 */
window.QUIZZES = {
  1: [
    {
      name: '先找主干',
      done: '找动词 → 找主语 → 剩下的都是修饰，这条路径走顺了。',
      steps: [
        {
          q: 'The students who failed the exam last week are allowed to retake it in January. 这句话的主句主语是什么？',
          options: [
            { t: 'The students', ok: true, tip: 'who... 只是插在中间描述 students 的，主干是 The students are allowed。' },
            { t: 'the exam', why: 'exam 在 who 从句里，是 failed 的宾语，不是主句主语。' },
            { t: 'last week', why: '时间状语，修饰 failed，不是名词性成分。' }
          ]
        },
        {
          q: '同一句话里，哪个是主句谓语？',
          options: [
            { t: 'failed', why: 'failed 在 who 引导的定语从句里，不是主干谓语。' },
            { t: 'are allowed', ok: true, tip: '被 who 领走的是 failed，剩下的 are allowed 才是主句谓语。' },
            { t: 'to retake', why: '不定式短语，跟在 are allowed 后面作补语，不能当谓语。' }
          ]
        },
        {
          q: '这句话的中文大意是？',
          options: [
            { t: '上周考试不及格的学生，一月可以补考。', ok: true, tip: 'who failed... 限定的是「哪些学生」，主干说「这些学生可以补考」。' },
            { t: '学生们上周考试失败，被允许一月重考。', why: '顺序没错，但把 who 从句当成了主句——差别在于「不及格的是全体学生」还是「只是那部分学生」。' },
            { t: '考试允许学生在一月重考。', why: '主语认错了：是 students 被允许，不是 exam 允许。' }
          ]
        }
      ]
    },
    {
      name: '修饰语挂回原位',
      done: '过去分词、who 从句、that 宾语从句，都能各归各位了。',
      steps: [
        {
          q: 'The report published by the university shows that... 中，published by the university 修饰谁？',
          options: [
            { t: 'The report', ok: true, tip: '过去分词短语紧跟名词，修饰的就是这个名词——「由大学发布的报告」。' },
            { t: 'the university', why: 'by the university 是动作的执行者，但整个短语描述的是 report。' },
            { t: 'shows', why: '动词不能被过去分词短语修饰；这个短语夹在 report 和 shows 之间，是在补充 report。' }
          ]
        },
        {
          q: '拆 students who sleep less than six hours do worse in exams：主语是？',
          options: [
            { t: 'students', ok: true, tip: 'who 从句修饰 students，主干是 students do worse。' },
            { t: 'six hours', why: '在 who 从句里，是 sleep 的宾语，不是整个从句的主语。' },
            { t: 'exams', why: 'in exams 是介词短语，exams 只是 in 的宾语。' }
          ]
        },
        {
          q: '整句 The report published by the university shows that students who sleep less than six hours do worse in exams. 的中文是？',
          options: [
            { t: '大学发布的报告显示，睡眠少于六小时的学生考试发挥更差。', ok: true, tip: '三层都照顾到了：报告由大学发布 / 报告显示 / 睡眠少的学生考得差。' },
            { t: '报告发布了大学，显示学生睡六小时更差。', why: 'published by 是「由……发布」，不是「发布……」。介词 by 反过来理解。' },
            { t: '报告说，学生睡眠少于六小时。', why: '漏了 do worse in exams——「发挥更差」这个最重要的结论丢了。' }
          ]
        }
      ]
    }
  ],
  2: [
    {
      name: '被动怎么变',
      done: '宾语提前、be + 过去分词、时态跟着 be 走——三步固定。',
      steps: [
        {
          q: '把 The university published the report. 改成被动，第一步做什么？',
          options: [
            { t: '把宾语 the report 提到句首当主语', ok: true, tip: '被动就是把承受动作的人或物提到最前面。' },
            { t: '把 published 改成 publishing', why: '被动用过去分词 published，不是 -ing 形式。' },
            { t: '在句首加 It', why: 'It 是「据说 / 据报道」那类句型的占位主语，不是所有被动都要 It。' }
          ]
        },
        {
          q: 'The report ___ by the university last week.',
          options: [
            { t: 'was published', ok: true, tip: '一般过去 + 被动 = was / were + 过去分词。' },
            { t: 'is published', why: 'last week 是过去时间，be 要用 was，不是 is。' },
            { t: 'has published', why: 'has published 是主动的现在完成——报告不会自己发布；被动要 has been published。' }
          ]
        },
        {
          q: '「这个问题已经被解决了。」译成英文？',
          options: [
            { t: 'The problem has been solved.', ok: true, tip: '现在完成被动 = have / has been + 过去分词。' },
            { t: 'The problem has solved.', why: '少了 been，变成主动语态，意思成了「问题自己解决了」。' },
            { t: 'The problem is solved already.', why: '意思接近，但「已经」对应现在完成更准；is solved 只是描述现在的状态。' }
          ]
        }
      ]
    },
    {
      name: '翻译里的被动',
      done: '无主句、「据说」、情态动词，都能用被动接住了。',
      steps: [
        {
          q: '「据说这座城市历史悠久。」最标准的译法是？',
          options: [
            { t: 'It is said that the city has a long history.', ok: true, tip: 'It is said that + 完整句子，是固定句型，不要换语序。' },
            { t: 'It says that the city has a long history.', why: 'It says 是「它说」，主语不明；固定句型是 It is said that...' },
            { t: 'The city is said that has a long history.', why: '两个句型混了：要么 It is said that + 句子，要么 The city is said to have...' }
          ]
        },
        {
          q: '「这个计划得到了广泛支持。」译成英文？',
          options: [
            { t: 'The plan was widely supported.', ok: true, tip: '「得到」= 被支持，be + 过去分词，副词 widely 放中间。' },
            { t: 'The plan widely supported.', why: '少了 be，成了主动语态，而且 plan 不会支持别人。' },
            { t: 'The plan was widely supporting.', why: '被动用过去分词 supported，不是 -ing。' }
          ]
        },
        {
          q: '下面哪个动词不能变被动？',
          options: [
            { t: 'happen', ok: true, tip: '不及物动词没有被动，不能说 was happened，要说 What happened?' },
            { t: 'publish', why: 'publish 是及物动词，可以被动：was published。' },
            { t: 'solve', why: 'solve 是及物动词，可以被动：was solved。' }
          ]
        }
      ]
    }
  ],
  3: [
    {
      name: '认出是哪一种从句',
      done: '名词后是定语、动词后是宾语、because/if 领的是状语——位置一看就清楚。',
      steps: [
        {
          q: 'The man who lives next door is a teacher. 里 who 从句是什么？',
          options: [
            { t: '定语从句，修饰 the man', ok: true, tip: 'who 从句紧跟在名词 the man 后面，回答「哪个人」。' },
            { t: '宾语从句，作 is 的宾语', why: 'is 是系动词，后面跟的是表语 a teacher，不是这个从句。' },
            { t: '状语从句，表示原因', why: '从句里没有 because / if / when 这类引导词，也不是在交代原因。' }
          ]
        },
        {
          q: 'He said that he would come. 里 that 从句是什么？',
          options: [
            { t: '宾语从句，作 said 的宾语', ok: true, tip: 'said 后面整件事「他会来」就是说的内容。' },
            { t: '定语从句，修饰 He', why: '定语从句要跟在名词后面，而且 He 是代词作主语，这里不修饰它。' },
            { t: '状语从句，表示条件', why: 'that 不引导条件状语；条件状语用 if / unless。' }
          ]
        },
        {
          q: 'Because it rained, we stayed at home. 里 because 从句是什么？',
          options: [
            { t: '状语从句，表示原因', ok: true, tip: 'because 引导原因状语从句，说明「为什么待在家」。' },
            { t: '定语从句，修饰 home', why: '从句在句首，离 home 很远，也不是在限定 home。' },
            { t: '宾语从句，作 stayed 的宾语', why: 'stayed 是不及物动词，后面不接宾语从句。' }
          ]
        }
      ]
    },
    {
      name: '拆开混合长句',
      done: '定语、宾语、状语三种从句，能在同一句里各就各位了。',
      steps: [
        {
          q: 'Students who want to improve their English should read more. 的主干主语是？',
          options: [
            { t: 'Students', ok: true, tip: 'who 从句只是修饰 Students，主干是 Students should read more。' },
            { t: 'their English', why: '在 who 从句里，是 improve 的宾语。' },
            { t: 'more', why: 'read more 里的 more 是副词，不是主语。' }
          ]
        },
        {
          q: 'I don\'t know if he will come. 里的 if 是什么意思？',
          options: [
            { t: '是否', ok: true, tip: '跟在 know 后面，if 引导宾语从句，意思是「是否」。' },
            { t: '如果', why: '「如果」的 if 引导条件状语从句，通常放句首或主句后；这里在 know 后面，是「是否」。' },
            { t: '因为', why: '「因为」是 because，不是 if。' }
          ]
        },
        {
          q: 'If it rains, we will stay home. 里的 if 是什么意思？',
          options: [
            { t: '如果', ok: true, tip: '句首的 if 引导条件状语从句：如果下雨，就待在家。' },
            { t: '是否', why: '「是否」的 if 要跟在 ask / know / wonder 这类动词后面，这里没有。' },
            { t: '虽然', why: '「虽然」是 although / though。' }
          ]
        }
      ]
    }
  ],
  4: [
    {
      name: '三选一',
      done: '主动进行用 doing、被动完成用 done、目的将来用 to do。',
      steps: [
        {
          q: 'The man ___ at the door is my teacher.（stand）',
          options: [
            { t: 'standing', ok: true, tip: '男人和 stand 是主动关系，且正在站 → doing。' },
            { t: 'stood', why: 'stood 是过去分词，表示被动或完成；人「站着」是主动的。' },
            { t: 'to stand', why: 'to do 表示目的或将来，这里不是「为了站」。' }
          ]
        },
        {
          q: 'The problems ___ in the report need to be solved.（mention）',
          options: [
            { t: 'mentioned', ok: true, tip: '问题是被提到的 → 被动 → 过去分词 mentioned。' },
            { t: 'mentioning', why: 'doing 表示主动；问题不会主动 mention 别的东西。' },
            { t: 'to mention', why: 'to do 表示目的/将来，这里说的是「被提到的那些问题」。' }
          ]
        },
        {
          q: 'I want ___ English well.（learn）',
          options: [
            { t: 'to learn', ok: true, tip: 'want 后面跟 to do：want to learn。' },
            { t: 'learning', why: 'want 不跟 doing；跟 doing 的是 enjoy / mind / finish 这类。' },
            { t: 'learned', why: '过去分词表示被动或完成，这里说「想学」是主动、将来。' }
          ]
        }
      ]
    },
    {
      name: '固定搭配别记反',
      done: 'to 是介词还是不定式、used to 的两种意思，都分清了。',
      steps: [
        {
          q: 'I look forward to ___ you.（see）',
          options: [
            { t: 'seeing', ok: true, tip: 'look forward to 里的 to 是介词，后面跟 doing。' },
            { t: 'see', why: '介词 to 后面不能直接跟动词原形。' },
            { t: 'be seen', why: '这里不是被动；「期待见到你」是主动。' }
          ]
        },
        {
          q: 'She enjoys ___ music.（listen to）',
          options: [
            { t: 'listening to', ok: true, tip: 'enjoy 后面跟 doing：enjoy listening to music。' },
            { t: 'to listen to', why: 'enjoy 不跟 to do；跟 to do 的是 want / hope / decide。' },
            { t: 'listen to', why: 'enjoy 后面不能直接跟动词原形。' }
          ]
        },
        {
          q: 'He used to ___ early.（get up）',
          options: [
            { t: 'get up', ok: true, tip: 'used to do 表示「过去常常做」，后面跟动词原形。' },
            { t: 'getting up', why: '那是 be used to doing（习惯于）的结构，意思不同。' },
            { t: 'got up', why: 'used to 后面用原形，不再变过去式。' }
          ]
        }
      ]
    }
  ],
  5: [
    {
      name: '三个时态怎么选',
      done: '和现在有没有关系、是不是过去的过去，两条判断走顺了。',
      steps: [
        {
          q: 'I ___ my key, so I can\'t open the door.',
          options: [
            { t: 'have lost', ok: true, tip: '丢钥匙的结果影响现在——开不了门，所以用现在完成。' },
            { t: 'lost', why: '单纯说「过去丢了」不强调现在的结果；后半句 can\'t open 说明结果还在。' },
            { t: 'had lost', why: '过去完成要有另一个过去动作作参照；这里参照的是「现在」。' }
          ]
        },
        {
          q: 'When I arrived at the station, the train ___.',
          options: [
            { t: 'had left', ok: true, tip: '到达是过去，火车走得更早——过去的过去，用 had left。' },
            { t: 'has left', why: 'has left 的落点在现在，可整句讲的是过去某次到站。' },
            { t: 'leaves', why: '一般现在表示习惯或事实，和「那天到站」不搭。' }
          ]
        },
        {
          q: 'I ___ here since 2020.',
          options: [
            { t: 'have lived', ok: true, tip: 'since + 时间点，主句用现在完成，表示从过去持续到现在。' },
            { t: 'lived', why: 'lived 表示「曾经住过」，不表示一直住到现在。' },
            { t: 'live', why: '一般现在讲现在的事实，但 since 2020 要求「从那时持续到现在」的完成体。' }
          ]
        }
      ]
    },
    {
      name: '信号词对号入座',
      done: 'yesterday 配过去、already 配现在完成、by the time 配过去完成。',
      steps: [
        {
          q: '句子里出现 yesterday，通常用哪个时态？',
          options: [
            { t: '一般过去', ok: true, tip: 'yesterday / last week / in 2020 / ago 都是明确的过去时间点。' },
            { t: '现在完成', why: '现在完成不能和明确的过去时间连用——说 yesterday 就不能说 have done。' },
            { t: '过去完成', why: '过去完成需要「另一个过去动作」作参照，光有 yesterday 不够。' }
          ]
        },
        {
          q: 'already / yet / just / ever 提示哪个时态？',
          options: [
            { t: '现在完成', ok: true, tip: '这些词说的是「到目前为止」的状态。' },
            { t: '一般过去', why: '一般过去配 yesterday / ago 这类时间点，不配 already。' },
            { t: '过去完成', why: '过去完成常配 by the time / before，落脚点在过去的某一刻。' }
          ]
        },
        {
          q: 'by the time 通常提示哪个时态？',
          options: [
            { t: '过去完成', ok: true, tip: 'by the time + 过去动作，主句常用 had done，表示更早发生。' },
            { t: '一般过去', why: '两个动作都用一般过去，就分不出谁先谁后了；要体现「更早」得用 had done。' },
            { t: '现在进行', why: '现在进行表示正在发生，和「到……为止」不搭。' }
          ]
        }
      ]
    }
  ],
  6: [
    {
      name: '找真正的主语',
      done: '介词短语不算主语，单复数看核心名词。',
      steps: [
        {
          q: 'The number of students ___ increasing.',
          options: [
            { t: 'is', ok: true, tip: '主语是 The number（数量），单数，用 is。' },
            { t: 'are', why: '被 of students 带跑了；真正的核心词是 number。' },
            { t: 'have', why: '主语单数，而且 increasing 前面要用 be 动词构成进行时。' }
          ]
        },
        {
          q: 'A number of students ___ interested in the lecture.',
          options: [
            { t: 'are', ok: true, tip: 'a number of = 许多，主语是 students，复数用 are。' },
            { t: 'is', why: '这里不是「数量」，而是「许多学生」，谓语跟 students 一致。' },
            { t: 'has', why: 'interested 是形容词，前面要用 be 动词，不是 have。' }
          ]
        },
        {
          q: 'Neither the teacher nor the students ___ here.',
          options: [
            { t: 'are', ok: true, tip: 'neither...nor 就近原则：离谓语最近的 students 是复数，用 are。' },
            { t: 'is', why: '如果最近的是单数（neither the students nor the teacher），才用 is。' },
            { t: 'was', why: '时态要看句意；这里说的是现在的状态，用 are 最自然。' }
          ]
        }
      ]
    },
    {
      name: '容易看错的词',
      done: 'news、everyone、quality 这些坑都绕过去了。',
      steps: [
        {
          q: 'The quality of the products ___ very important.',
          options: [
            { t: 'is', ok: true, tip: '主语是 quality（不可数/单数），products 只是介词宾语。' },
            { t: 'are', why: '被 products 带跑了；核心主语是 quality。' },
            { t: 'have', why: 'important 是形容词，前面要用 be 动词。' }
          ]
        },
        {
          q: 'Everyone ___ the answer.',
          options: [
            { t: 'knows', ok: true, tip: 'everyone 看着像复数，其实作单数，动词加 -s。' },
            { t: 'know', why: 'everyone / everybody / somebody 都按单数处理。' },
            { t: 'are knowing', why: 'know 是状态动词，一般不用进行时。' }
          ]
        },
        {
          q: 'The news ___ surprising.',
          options: [
            { t: 'is', ok: true, tip: 'news 虽然以 -s 结尾，但是不可数名词，谓语用单数。' },
            { t: 'are', why: 'news 不是复数；类似的还有 information、advice、furniture。' },
            { t: 'were', why: '这里说的是现在的事实，用 is；而且 news 作主语是单数。' }
          ]
        }
      ]
    }
  ],
  7: [
    {
      name: '形式别变错',
      done: '短词加 -er、长词加 more、不规则单独记。',
      steps: [
        {
          q: 'This book is ___ than that one.（interesting）',
          options: [
            { t: 'more interesting', ok: true, tip: 'interesting 是多音节词，比较级用 more，不加 -er。' },
            { t: 'interestinger', why: '多音节词不加 -er；而且 more interesting 才是标准形式。' },
            { t: 'most interesting', why: 'most 是最高级，句子后面有 than，说明是两者比较。' }
          ]
        },
        {
          q: 'She is one of ___ students in our class.（tall）',
          options: [
            { t: 'the tallest', ok: true, tip: 'one of the + 最高级 + 复数名词：最……的之一。' },
            { t: 'the taller', why: 'taller 是比较级，用于两者；这里是班里所有人里比。' },
            { t: 'tallest', why: '最高级前通常要加 the。' }
          ]
        },
        {
          q: 'The more you practice, ___ you will be.',
          options: [
            { t: 'the better', ok: true, tip: 'the + 比较级, the + 比较级：越……越……' },
            { t: 'the best', why: '这个句型两边都用比较级，不用最高级。' },
            { t: 'better', why: '后半句也要有 the：the better you will be。' }
          ]
        }
      ]
    },
    {
      name: '作文里直接用',
      done: 'more and more、the more...the more、one of the most，三个句型能套了。',
      steps: [
        {
          q: '下面哪个是错的？',
          options: [
            { t: 'more better', ok: true, tip: '双重比较：more 和 -er 只能选一个，正确是 better。' },
            { t: 'much better', why: 'much 修饰比较级是对的：好得多。' },
            { t: 'far more important', why: 'far 修饰比较级也是对的：重要得多。' }
          ]
        },
        {
          q: '「英语和数学一样重要」用 as ... as 怎么翻？',
          options: [
            { t: 'English is as important as math.', ok: true, tip: 'as ... as 中间用原级 important。' },
            { t: 'English is as more important as math.', why: 'as ... as 中间不能用比较级。' },
            { t: 'English is more important as math.', why: '两者比较要用 than，或者用 as ... as 结构。' }
          ]
        },
        {
          q: '「越来越多的人选择住在城市」怎么翻？',
          options: [
            { t: 'More and more people choose to live in cities.', ok: true, tip: 'more and more + 复数名词，是「越来越多」的固定说法。' },
            { t: 'More people and more choose to live in cities.', why: 'more and more 是一个整体，不能拆开。' },
            { t: 'The more people choose to live in cities.', why: 'the more 后面要接从句构成「越……越……」，这里句子没写完。' }
          ]
        }
      ]
    }
  ],
  8: [
    {
      name: '看空判词性',
      done: '冠词后填名词、主语后填动词、名词前填形容词、动词前填副词。',
      steps: [
        {
          q: 'The government has taken effective ___ to protect the environment.',
          options: [
            { t: 'measures', ok: true, tip: 'effective 是形容词，后面缺名词；「采取措施」用 measures，复数。' },
            { t: 'measure', why: 'measure 是可数名词，单数前面必须有 a / the，这里什么都没有，所以要用复数 measures。' },
            { t: 'measuring', why: 'measuring 是动名词 / 分词，不能作 taken 的宾语中心词。' }
          ]
        },
        {
          q: 'With the rapid ___ of technology, our life has changed greatly.',
          options: [
            { t: 'development', ok: true, tip: 'rapid 是形容词，of 前面缺名词：the rapid development of technology。' },
            { t: 'develop', why: 'develop 是动词，不能放在形容词 rapid 后面。' },
            { t: 'developed', why: 'developed 是形容词/过去分词，不能作 of 前面的中心名词。' }
          ]
        },
        {
          q: 'The company has grown ___ in recent years.',
          options: [
            { t: 'rapidly', ok: true, tip: '修饰动词 grown，用副词 rapidly。' },
            { t: 'rapid', why: 'rapid 是形容词，不能修饰动词 grown。' },
            { t: 'rapidity', why: 'rapidity 是名词，不能修饰动词。' }
          ]
        }
      ]
    },
    {
      name: '三个常见陷阱',
      done: '-ly 不一定是副词、一词多性、动词形式，都记住了。',
      steps: [
        {
          q: 'friendly 是什么词性？',
          options: [
            { t: '形容词', ok: true, tip: 'friendly / lovely / daily 虽然以 -ly 结尾，但都是形容词。' },
            { t: '副词', why: '不是所有 -ly 都是副词；friendly 修饰名词，是形容词。' },
            { t: '名词', why: 'friendly 不能作名词；名词是 friend。' }
          ]
        },
        {
          q: 'record 可以是什么词性？',
          options: [
            { t: '名词和动词', ok: true, tip: 'a record（记录，名词）/ to record（记录，动词），重音位置也不同。' },
            { t: '只能是名词', why: 'record 也可以作动词：record a video。' },
            { t: '只能是动词', why: 'record 也可以作名词：keep a record。' }
          ]
        },
        {
          q: '确定空里是动词后，还要看什么？',
          options: [
            { t: '时态、第三人称单数、主动还是被动', ok: true, tip: '词性对了只是第一步，形式不对照样错。' },
            { t: '只要意思对就行', why: '四级选词填空按空给分，形式错了就是错。' },
            { t: '看它是不是形容词', why: '已经确定是动词，不用再判词性。' }
          ]
        }
      ]
    }
  ],
  9: [
    {
      name: '三段各写什么',
      done: '开头点题、中间两点、结尾总结加建议——结构先稳住。',
      steps: [
        {
          q: '四级作文第一段最该写什么？',
          options: [
            { t: '点出现象，再亮出自己的观点', ok: true, tip: '两句就够：Nowadays... + In my opinion...' },
            { t: '把两个理由详细展开', why: '那是第二段的事；第一段展开会把篇幅用光，后面没得写。' },
            { t: '先写一个具体故事', why: '故事容易跑题、耗时，四级作文求稳不求花。' }
          ]
        },
        {
          q: '第二段怎么写最稳？',
          options: [
            { t: '两个理由，各用 First / Second 领一句，后面补一句解释', ok: true, tip: '结构清楚比词汇高级更得分。' },
            { t: '一个理由写到底，越深越好', why: '一个理由撑不满 80 词，也显得单薄。' },
            { t: '列五个理由，每个一句', why: '五个理由每个都说不透，句子出错的机会还更多。' }
          ]
        },
        {
          q: '结尾段怎么写？',
          options: [
            { t: 'In conclusion 总结一句，再用 should / it is advisable to 提一句建议', ok: true, tip: '总结 + 建议，收得稳，也显得完整。' },
            { t: '提出一个新观点', why: '结尾开新话题，结构就散了。' },
            { t: '把第一段原句再抄一遍', why: '原样重复不加分；换个说法总结。' }
          ]
        }
      ]
    },
    {
      name: '挑出句子里的错',
      done: '主谓一致、缺连词、开头句型——三个高频扣分点都认出来了。',
      steps: [
        {
          q: 'More and more students likes part-time jobs. 错在哪？',
          options: [
            { t: '主谓不一致：students 是复数，要用 like', ok: true, tip: '写完数一遍主语单复数，这是最便宜的两分。' },
            { t: '时态错了，要用过去时', why: '讲的是现在的趋势，一般现在时是对的。' },
            { t: 'part-time 要加 -s', why: 'part-time 是形容词，修饰 jobs，不加 -s。' }
          ]
        },
        {
          q: 'Students like part-time jobs they can earn money. 的问题是什么？',
          options: [
            { t: '两个句子硬拼在一起，中间缺连词', ok: true, tip: '加 because：...jobs because they can earn money。' },
            { t: 'like 后面不能跟名词', why: 'like 是及物动词，后面正该跟名词。' },
            { t: 'jobs 要用单数', why: '泛指兼职工作，复数没问题。' }
          ]
        },
        {
          q: '「随着经济的发展」怎么翻？',
          options: [
            { t: 'With the development of the economy', ok: true, tip: 'With the development of + 名词，万能开头。' },
            { t: 'With the economy develops', why: 'with 后面要跟名词或名词短语，不能直接跟句子。' },
            { t: 'As the development of the economy', why: 'as 后面跟句子；要跟名词短语用 with。' }
          ]
        }
      ]
    }
  ],
  10: [
    {
      name: '先拆中文',
      done: '主干、修饰、状语分开处理，不再逐字翻。',
      steps: [
        {
          q: '「随着经济的发展，越来越多的中国人选择出国旅游。」主干是？',
          options: [
            { t: '中国人选择旅游', ok: true, tip: '主干是 Chinese people choose to travel；其余都是修饰和状语。' },
            { t: '经济发展', why: '那是「随着」引导的状语，不是句子主干。' },
            { t: '越来越多', why: '这是修饰「中国人」的定语，不能单独当主干。' }
          ]
        },
        {
          q: '「随着经济的发展」怎么翻？',
          options: [
            { t: 'With the development of the economy', ok: true, tip: 'With the development of + 名词，固定搭配。' },
            { t: 'With the economy develops', why: 'with 后面要跟名词短语，不能直接跟句子。' },
            { t: 'As the development of the economy', why: 'as 后面跟句子；跟名词短语要用 with。' }
          ]
        },
        {
          q: '「中国是一个历史悠久的国家。」怎么翻最稳？',
          options: [
            { t: 'China is a country with a long history.', ok: true, tip: '主干 China is a country，修饰用 with 短语。' },
            { t: 'China is a country has a long history.', why: '两个谓语 is 和 has 硬拼，中间缺 which/that。' },
            { t: 'China is a long history country.', why: '词序不对；「历史悠久的」应该说 with a long history。' }
          ]
        }
      ]
    },
    {
      name: '没有主语怎么办',
      done: '被动、it 占位、补 we，三种办法都记住了。',
      steps: [
        {
          q: '「很多国家说英语。」最自然的译法是？',
          options: [
            { t: 'English is spoken in many countries.', ok: true, tip: '中文无主句，英文用被动补主语。' },
            { t: 'Many countries are spoken English.', why: '被动用反了：被说的是 English，不是国家；而且 speak 的宾语是 English。' },
            { t: 'English speaks in many countries.', why: 'speak 是及物动词，English 不会自己 speak。' }
          ]
        },
        {
          q: '「保护环境很重要。」怎么翻？',
          options: [
            { t: 'It is important to protect the environment.', ok: true, tip: '用 it 作形式主语，真正的主语是 to protect...。' },
            { t: 'Protect the environment is important.', why: '动词原形不能直接作主语，要用 to do 或 doing。' },
            { t: 'It is important protect the environment.', why: 'important 后面缺 to。' }
          ]
        },
        {
          q: '「据说这座桥建于 1998 年。」怎么翻？',
          options: [
            { t: 'It is said that the bridge was built in 1998.', ok: true, tip: 'It is said that + 句子；「建于」用被动 was built。' },
            { t: 'It says the bridge was built in 1998.', why: 'It says 是「它说」，固定句型是 It is said that...' },
            { t: 'The bridge is said that was built in 1998.', why: '句型混了：要么 It is said that + 句子，要么 The bridge is said to have been built...' }
          ]
        }
      ]
    }
  ],
  11: [
    {
      name: '词块对号',
      done: '文化、教育、科技三类词块，能直接取用了。',
      steps: [
        {
          q: '「文化遗产」的英文是？',
          options: [
            { t: 'cultural heritage', ok: true, tip: 'heritage 不可数，不加 s。' },
            { t: 'culture heritage', why: '修饰名词要用形容词 cultural，不是名词 culture。' },
            { t: 'cultural heritages', why: 'heritage 是不可数名词，通常不加 -s。' }
          ]
        },
        {
          q: '「义务教育」的英文是？',
          options: [
            { t: 'compulsory education', ok: true, tip: 'compulsory = 义务的、强制的。' },
            { t: 'obligation education', why: 'obligation 是名词「义务」，修饰 education 要用形容词 compulsory。' },
            { t: 'free education', why: 'free 是「免费的」，不等于「义务教育」。' }
          ]
        },
        {
          q: '「高铁」的英文是？',
          options: [
            { t: 'high-speed railway', ok: true, tip: 'high-speed 作定语，中间加连字符。' },
            { t: 'high iron', why: '这是字面直译，英文里不这么说。' },
            { t: 'fast train', why: 'fast train 只是「快车」，不是「高铁」的固定说法。' }
          ]
        }
      ]
    },
    {
      name: '整句翻译',
      done: 'play an important role、be regarded as、be interested in，三个句型能用了。',
      steps: [
        {
          q: '「传统文化在我们的日常生活中起着重要作用。」',
          options: [
            { t: 'Traditional culture plays an important role in our daily life.', ok: true, tip: 'play an important role in 是固定搭配。' },
            { t: 'Traditional culture plays important role in our daily life.', why: 'role 是可数名词，前面漏了 an：play an important role。' },
            { t: 'Traditional culture takes an important role in our daily life.', why: '固定搭配是 play a role，不是 take a role。' }
          ]
        },
        {
          q: '「春节被认为是中国最重要的节日。」',
          options: [
            { t: 'The Spring Festival is regarded as the most important festival in China.', ok: true, tip: 'be regarded as = 被认为；节日名首字母大写。' },
            { t: 'The Spring Festival regards as the most important festival in China.', why: '少了 be，成了主动；春节不会「认为」别人。' },
            { t: 'The spring festival is regarded as most important festival in China.', why: '专有名词要大写；最高级前要加 the。' }
          ]
        },
        {
          q: '「越来越多的外国人对中国传统文化感兴趣。」',
          options: [
            { t: 'More and more foreigners are interested in traditional Chinese culture.', ok: true, tip: 'be interested in + 名词，是固定搭配。' },
            { t: 'More and more foreigners are interesting in traditional Chinese culture.', why: 'interesting 修饰物（令人感兴趣的）；人「感兴趣」用 interested。' },
            { t: 'More and more foreigners interest in traditional Chinese culture.', why: 'interest 作动词是及物动词，要说 interest sb. in sth.；这里用 be interested in。' }
          ]
        }
      ]
    }
  ],
  12: [
    {
      name: '模板顺序',
      done: '现象类、观点类两套骨架的段落功能分清了。',
      steps: [
        {
          q: '现象类作文第一段写什么？',
          options: [
            { t: '点出现象，说明它引起了关注', ok: true, tip: 'Nowadays, ___ has become a common phenomenon...' },
            { t: '直接给三条建议', why: '建议放在第三段；第一段先立住现象。' },
            { t: '写自己的个人经历', why: '个人经历可以当例子放第二段，第一段先点题。' }
          ]
        },
        {
          q: '观点类作文第二段写什么？',
          options: [
            { t: '一方观点 + 另一方观点', ok: true, tip: 'Some people believe that... However, others argue that...' },
            { t: '只写自己支持的一方', why: '观点类要呈现双方，再在第三段给自己的想法。' },
            { t: '重复第一段的问题', why: '重复不加分，第二段要展开理由。' }
          ]
        },
        {
          q: '两套模板的第三段共同点是？',
          options: [
            { t: '总结并给出自己的看法或建议', ok: true, tip: 'In conclusion / In my opinion + 建议句。' },
            { t: '提出一个新话题', why: '结尾开新话题会显得结构散。' },
            { t: '把题目抄一遍', why: '抄题目不得分，还占篇幅。' }
          ]
        }
      ]
    },
    {
      name: '往模板里填',
      done: '主题词、连接词、细节补充都填得进去了。',
      steps: [
        {
          q: 'Nowadays, mobile payment ___ a common phenomenon in our society.',
          options: [
            { t: 'has become', ok: true, tip: '现在完成 has become，表示「已经成为」并持续到现在。' },
            { t: 'have become', why: '主语 mobile payment 是单数，用 has。' },
            { t: 'become', why: '主语是第三人称单数，一般现在也要 becomes；这里用 become 是错的。' }
          ]
        },
        {
          q: 'Some people believe that ___. However, others ___ that ...',
          options: [
            { t: 'argue', ok: true, tip: 'others argue that... 是「另一些人则认为」，观点类模板常用。' },
            { t: 'argues', why: 'others 是复数，动词用原形 argue。' },
            { t: 'arguing', why: '这里需要谓语动词，不能用 -ing 形式。' }
          ]
        },
        {
          q: '模板用得好的关键是什么？',
          options: [
            { t: '每段在模板句后面补一句自己的细节', ok: true, tip: '只写模板句内容分会很低；每段至少加一句具体的话。' },
            { t: '把模板句全部背下来原样写', why: '光有骨架没有内容，阅卷老师一眼能看出来。' },
            { t: '尽量多用高级词汇', why: '用错高级词比用对简单词更扣分。' }
          ]
        }
      ]
    }
  ]
};
