(() => {
  const data = [
  {
    "addr": "Метро Новомосковская",
    "road": "Магистраль «Солнцево-Бутово-Видное» (от Калужского ш. до ТПУ «Столбово»)",
    "id": "741298825",
    "note": "стройка",
    "title": "ДЭУ-26 · Новомосковская",
    "area": 8335.9,
    "desc": "<b>ДЭУ</b> — 26<br><b>Площадь проезжей части ОРП</b> — 8 335,90 м²<br><b>Примечание</b> — стройка<br><b>Адрес</b> — Метро Новомосковская<br><b>ID ОДХ</b> — 741298825<br><b>ОДХ</b> — Магистраль «Солнцево-Бутово-Видное» (от Калужского ш. до ТПУ «Столбово»)<br><b>Раздел</b> — ТиНАО · № 1<br><b>Координаты</b> — 55.557420, 37.470616<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/74129882500001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?l=sat%2Cskl&amp;ll=37.473363%2C55.558497&amp;mode=whatshere&amp;utm_source=main_stripe_big&amp;whatshere%5Bpoint%5D=37.470616%2C55.557420&amp;whatshere%5Bzoom%5D=17&amp;z=17\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.557420,37.470616\">Маршрут в Google Картах</a>",
    "color": "F57C00",
    "lat": "55.557420",
    "lon": "37.470616",
    "deu": "26"
  },
  {
    "addr": "Метро Саларьево; Киевское шоссе, 23-й км, дом 1, Поселение Московский, вблизи деревни Саларьево",
    "road": "ТиНАО, Дорога, соединяющая ул. Авиаторов с ул.Родниковая",
    "id": "676680894",
    "note": "",
    "title": "ДЭУ-26 · Саларьево ОРП 1",
    "area": 9698.73,
    "desc": "<b>ДЭУ</b> — 26<br><b>Площадь проезжей части ОРП</b> — 9 698,73 м²<br><b>Станция и ОРП</b> — Конечная станция &quot;Саларьево&quot; ОРП 1<br><b>Адрес</b> — Метро Саларьево; Киевское шоссе, 23-й км, дом 1, Поселение Московский, вблизи деревни Саларьево<br><b>ID ОДХ</b> — 676680894<br><b>ОДХ</b> — ТиНАО, Дорога, соединяющая ул. Авиаторов с ул.Родниковая<br><b>Раздел</b> — ТиНАО · № 2<br><b>Координаты</b> — 55.621052, 37.425080<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/99307289700001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?l=sat%2Cskl&amp;ll=37.424893%2C55.620671&amp;mode=search&amp;sll=37.424280%2C55.620796&amp;text=55.620796%2C37.424280&amp;utm_source=main_stripe_big&amp;z=18.01\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.621052,37.425080\">Маршрут в Google Картах</a>",
    "color": "0288D1",
    "lat": "55.621052",
    "lon": "37.425080",
    "deu": "26"
  },
  {
    "addr": "ул. Федосьино, дом 3",
    "road": "ТиНАО, г.Москва ул. Федосьино (пересечение с Боровским ш. ОРП)",
    "id": "316801059",
    "note": "не прилегает к ОДХ",
    "title": "ДЭУ-27 · Федосьино, 3",
    "area": 5508.25,
    "desc": "<b>ДЭУ</b> — 27<br><b>Площадь проезжей части ОРП</b> — 5 508,25 м²<br><b>Примечание</b> — не прилегает к ОДХ<br><b>Адрес</b> — ул. Федосьино, дом 3<br><b>ID ОДХ</b> — 316801059<br><b>ОДХ</b> — ТиНАО, г.Москва ул. Федосьино (пересечение с Боровским ш. ОРП)<br><b>Раздел</b> — ТиНАО · № 3<br><b>Координаты</b> — 55.635569, 37.340048<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/88758534200001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?l=sat%2Cskl&amp;ll=37.341298%2C55.635460&amp;mode=whatshere&amp;utm_source=main_stripe_big&amp;whatshere%5Bpoint%5D=37.340048%2C55.635569&amp;whatshere%5Bzoom%5D=18&amp;z=18\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.635569,37.340048\">Маршрут в Google Картах</a>",
    "color": "F57C00",
    "lat": "55.635569",
    "lon": "37.340048",
    "deu": "27"
  },
  {
    "addr": "Проектируемый пр-д № 5562, дом 8Ас1",
    "road": "ТиНАО, ОДХ г. Московский",
    "id": "797666094",
    "note": "",
    "title": "ДЭУ-14 · 3-й мкр Московский",
    "area": 1365.91,
    "desc": "<b>ДЭУ</b> — 14<br><b>Площадь проезжей части ОРП</b> — 1 365,91 м²<br><b>Станция и ОРП</b> — Конечная станция &quot;3-й мкр Московский&quot;<br><b>Адрес</b> — Проектируемый пр-д № 5562, дом 8Ас1<br><b>ID ОДХ</b> — 797666094<br><b>ОДХ</b> — ТиНАО, ОДХ г. Московский<br><b>Раздел</b> — ТиНАО · № 4<br><b>Координаты</b> — 55.595192, 37.349269<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/114671154900001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?l=sat%2Cskl&amp;ll=37.349256%2C55.595077&amp;mode=whatshere&amp;utm_source=main_stripe_big&amp;whatshere%5Bpoint%5D=37.349269%2C55.595192&amp;whatshere%5Bzoom%5D=19&amp;z=19\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.595192,37.349269\">Маршрут в Google Картах</a>",
    "color": "0288D1",
    "lat": "55.595192",
    "lon": "37.349269",
    "deu": "14"
  },
  {
    "addr": "Рабочий посёлок Киевский 14А",
    "road": "ТиНАО, ОДХ пос. Киевский",
    "id": "797800164",
    "note": "не прилегает к ОДХ",
    "title": "ДЭУ-24 · Поселок Киевский",
    "area": 809.55,
    "desc": "<b>ДЭУ</b> — 24<br><b>Площадь проезжей части ОРП</b> — 809,55 м²<br><b>Примечание</b> — не прилегает к ОДХ<br><b>Станция и ОРП</b> — Конечная станция &quot;Поселок Киевский&quot;<br><b>Адрес</b> — Рабочий посёлок Киевский 14А<br><b>ID ОДХ</b> — 797800164<br><b>ОДХ</b> — ТиНАО, ОДХ пос. Киевский<br><b>Раздел</b> — ТиНАО · № 5<br><b>Координаты</b> — 55.427809, 36.864336<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/114654839300001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?l=sat%2Cskl&amp;ll=36.864791%2C55.427974&amp;mode=whatshere&amp;utm_source=main_stripe_big&amp;whatshere%5Bpoint%5D=36.864336%2C55.427809&amp;whatshere%5Bzoom%5D=19&amp;z=19\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.427809,36.864336\">Маршрут в Google Картах</a>",
    "color": "F57C00",
    "lat": "55.427809",
    "lon": "36.864336",
    "deu": "24"
  },
  {
    "addr": "Поселение Новофедоровское,пос. Рассудово, д. 2 вблизи ж/д ст \"Рассудово\"",
    "road": "Пос. Московский, мкр. 3, вблизи д. 8",
    "id": "10005808",
    "note": "",
    "title": "ДЭУ-24 · Рассудово",
    "area": 1937.47,
    "desc": "<b>ДЭУ</b> — 24<br><b>Площадь проезжей части ОРП</b> — 1 937,47 м²<br><b>Станция и ОРП</b> — Конечная станция &quot;Рассудово&quot;<br><b>Адрес</b> — Поселение Новофедоровское,пос. Рассудово, д. 2 вблизи ж/д ст &quot;Рассудово&quot;<br><b>ID ОДХ</b> — 10005808<br><b>ОДХ</b> — Пос. Московский, мкр. 3, вблизи д. 8<br><b>Раздел</b> — ТиНАО · № 6<br><b>Координаты</b> — 55.480840, 36.916780<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/103455762200001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?l=sat%2Cskl&amp;ll=36.917705%2C55.481015&amp;mode=whatshere&amp;utm_source=main_stripe_big&amp;whatshere%5Bpoint%5D=36.916780%2C55.480840&amp;whatshere%5Bzoom%5D=19&amp;z=19\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.480840,36.916780\">Маршрут в Google Картах</a>",
    "color": "0288D1",
    "lat": "55.480840",
    "lon": "36.916780",
    "deu": "24"
  },
  {
    "addr": "напротив СНТ Зверево, д.3, деревня Зверево, район Бекасово,",
    "road": "ТиНАО, посел. Новофедоровское, А-101-Рассудово-д.Зверево (Рассудово-Ожигово-Селятино)",
    "id": "10005808",
    "note": "",
    "title": "ДЭУ-24 · Зверево",
    "area": 751.53,
    "desc": "<b>ДЭУ</b> — 24<br><b>Площадь проезжей части ОРП</b> — 751,53 м²<br><b>Адрес</b> — напротив СНТ Зверево, д.3, деревня Зверево, район Бекасово,<br><b>ID ОДХ</b> — 10005808<br><b>ОДХ</b> — ТиНАО, посел. Новофедоровское, А-101-Рассудово-д.Зверево (Рассудово-Ожигово-Селятино)<br><b>Раздел</b> — ТиНАО · № 7<br><b>Координаты</b> — 55.509206, 36.935821<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/103455762200001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/?l=sat%2Cskl&amp;ll=36.937168%2C55.508941&amp;mode=whatshere&amp;whatshere%5Bpoint%5D=36.935821%2C55.509206&amp;whatshere%5Bzoom%5D=19&amp;z=19\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.509206,36.935821\">Маршрут в Google Картах</a>",
    "color": "0288D1",
    "lat": "55.509206",
    "lon": "36.935821",
    "deu": "24"
  },
  {
    "addr": "Село Кленово, ул. Центральная, дом 5",
    "road": "ТиНАО, посел. Клёновское, с.Кленово -д.Свитино - д.Зыбино (»Подольск - А-101 «Москва - Малоярославец - Рославль» - Кленово - Жохово» - Свитино - Зыбино)",
    "id": "10005759",
    "note": "",
    "title": "ДЭУ-16 · Клёново",
    "area": 1615.81,
    "desc": "<b>ДЭУ</b> — 16<br><b>Площадь проезжей части ОРП</b> — 1 615,81 м²<br><b>Адрес</b> — Село Кленово, ул. Центральная, дом 5<br><b>ID ОДХ</b> — 10005759<br><b>ОДХ</b> — ТиНАО, посел. Клёновское, с.Кленово -д.Свитино - д.Зыбино (»Подольск - А-101 «Москва - Малоярославец - Рославль» - Кленово - Жохово» - Свитино - Зыбино)<br><b>Раздел</b> — ТиНАО · № 8<br><b>Координаты</b> — 55.323659, 37.348642<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/111796335900001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?l=sat%2Cskl&amp;ll=37.348669%2C55.323672&amp;mode=whatshere&amp;utm_source=main_stripe_big&amp;whatshere%5Bpoint%5D=37.348642%2C55.323659&amp;whatshere%5Bzoom%5D=19&amp;z=19\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.323659,37.348642\">Маршрут в Google Картах</a>",
    "color": "0288D1",
    "lat": "55.323659",
    "lon": "37.348642",
    "deu": "16"
  },
  {
    "addr": "Краснопахорский район, жилой посёлок № 3, дом 40",
    "road": "ТиНАО, посел. Клёновское, «Подольск - А-101»-поселок №3 («Подольск - А-101 «Москва - Малоярославец - Рославль»» - п. N 3)",
    "id": "10005743",
    "note": "",
    "title": "ДЭУ-16 · Жилой посёлок № 3",
    "area": 1254.29,
    "desc": "<b>ДЭУ</b> — 16<br><b>Площадь проезжей части ОРП</b> — 1 254,29 м²<br><b>Адрес</b> — Краснопахорский район, жилой посёлок № 3, дом 40<br><b>ID ОДХ</b> — 10005743<br><b>ОДХ</b> — ТиНАО, посел. Клёновское, «Подольск - А-101»-поселок №3 («Подольск - А-101 «Москва - Малоярославец - Рославль»» - п. N 3)<br><b>Раздел</b> — ТиНАО · № 9<br><b>Координаты</b> — 55.347529, 37.388402<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/114805291700001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?l=sat%2Cskl&amp;ll=37.389212%2C55.348137&amp;mode=whatshere&amp;utm_source=main_stripe_big&amp;whatshere%5Bpoint%5D=37.388402%2C55.347529&amp;whatshere%5Bzoom%5D=18&amp;z=18\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.347529,37.388402\">Маршрут в Google Картах</a>",
    "color": "0288D1",
    "lat": "55.347529",
    "lon": "37.388402",
    "deu": "16"
  },
  {
    "addr": "Филимонковский район, посёлок Первомайское, Рабочая улица, с31",
    "road": "ТиНАО, посел. Первомайское, п.Первомайское-д.Милюково (М-1 «Беларусь»-Крекшино-Троицк-Первомайская больница)",
    "id": "10005800",
    "note": "",
    "title": "ДЭУ-14 · Первомайское",
    "area": 1677.98,
    "desc": "<b>ДЭУ</b> — 14<br><b>Площадь проезжей части ОРП</b> — 1 677,98 м²<br><b>Адрес</b> — Филимонковский район, посёлок Первомайское, Рабочая улица, с31<br><b>ID ОДХ</b> — 10005800<br><b>ОДХ</b> — ТиНАО, посел. Первомайское, п.Первомайское-д.Милюково (М-1 «Беларусь»-Крекшино-Троицк-Первомайская больница)<br><b>Раздел</b> — ТиНАО · № 10<br><b>Координаты</b> — 55.535482, 37.152032<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/114792853300001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?l=sat%2Cskl&amp;ll=37.153088%2C55.535722&amp;mode=whatshere&amp;utm_source=main_stripe_big&amp;whatshere%5Bpoint%5D=37.152032%2C55.535482&amp;whatshere%5Bzoom%5D=19&amp;z=19\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.535482,37.152032\">Маршрут в Google Картах</a>",
    "color": "0288D1",
    "lat": "55.535482",
    "lon": "37.152032",
    "deu": "14"
  },
  {
    "addr": "г. Москва, НАО, п. Внуковское, поселок станции Внуково, квартал № 7,(район Внуково)",
    "road": "Внуковское шоссе (этап 1)",
    "id": "1042033245",
    "note": "",
    "title": "ДЭУ-27 · Платформа Мичуринец",
    "area": 16201.46,
    "desc": "<b>ДЭУ</b> — 27<br><b>Площадь проезжей части ОРП</b> — 16 201,46 м²<br><b>Станция и ОРП</b> — Конечная станций &quot;Платформа Мичуринец&quot;<br><b>Адрес</b> — г. Москва, НАО, п. Внуковское, поселок станции Внуково, квартал № 7,(район Внуково)<br><b>ID ОДХ</b> — 1042033245<br><b>ОДХ</b> — Внуковское шоссе (этап 1)<br><b>Раздел</b> — ТиНАО · № 11<br><b>Координаты</b> — 55.643711, 37.311608<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/104203324500001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?l=sat%2Cskl&amp;ll=37.312895%2C55.644397&amp;mode=whatshere&amp;utm_source=main_stripe_big&amp;whatshere%5Bpoint%5D=37.311608%2C55.643711&amp;whatshere%5Bzoom%5D=17&amp;z=17\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.643711,37.311608\">Маршрут в Google Картах</a>",
    "color": "0288D1",
    "lat": "55.643711",
    "lon": "37.311608",
    "deu": "27"
  },
  {
    "addr": "станция метро \"Рассказовка\" (г. Москва, ул. Анны Ахматовой, напротив д. 8)",
    "road": "ТПУ «Рассказовка»",
    "id": "1295522397",
    "note": "передаем",
    "title": "ДЭУ-27 · Рассказовка",
    "area": 8009.0,
    "desc": "<b>ДЭУ</b> — 27<br><b>Площадь проезжей части ОРП</b> — 8 009,00 м²<br><b>Примечание</b> — передаем<br><b>Станция и ОРП</b> — Конечная станция &quot;Рассказовка&quot;<br><b>Адрес</b> — станция метро &quot;Рассказовка&quot; (г. Москва, ул. Анны Ахматовой, напротив д. 8)<br><b>ID ОДХ</b> — 1295522397<br><b>ОДХ</b> — ТПУ «Рассказовка»<br><b>Раздел</b> — ТиНАО · № 12<br><b>Координаты</b> — 55.634532, 37.337555<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/129552239700001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?l=sat%2Cskl&amp;ll=37.337153%2C55.634271&amp;mode=whatshere&amp;utm_source=main_stripe_big&amp;whatshere%5Bpoint%5D=37.337555%2C55.634532&amp;whatshere%5Bzoom%5D=18&amp;z=18\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.634532,37.337555\">Маршрут в Google Картах</a>",
    "color": "F57C00",
    "lat": "55.634532",
    "lon": "37.337555",
    "deu": "27"
  },
  {
    "addr": "район Троицк, деревня Яковлево, Школьная улица, 17",
    "road": "ТиНАО, посел. Десеновское, А-101-д.Черепово-д.Яковлево (А-101 «Москва - Малоярославец - Рославль» - Яковлево)",
    "id": "10005765",
    "note": "",
    "title": "ДЭУ-14 · Яковлево",
    "area": 382.57,
    "desc": "<b>ДЭУ</b> — 14<br><b>Площадь проезжей части ОРП</b> — 382,57 м²<br><b>Адрес</b> — район Троицк, деревня Яковлево, Школьная улица, 17<br><b>ID ОДХ</b> — 10005765<br><b>ОДХ</b> — ТиНАО, посел. Десеновское, А-101-д.Черепово-д.Яковлево (А-101 «Москва - Малоярославец - Рославль» - Яковлево)<br><b>Раздел</b> — ТиНАО · № 13<br><b>Координаты</b> — 55.479790, 37.397064<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/114819874100001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?l=sat%2Cskl&amp;ll=37.397557%2C55.479920&amp;mode=whatshere&amp;utm_source=main_stripe_big&amp;whatshere%5Bpoint%5D=37.397064%2C55.479790&amp;whatshere%5Bzoom%5D=19&amp;z=19\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.479790,37.397064\">Маршрут в Google Картах</a>",
    "color": "0288D1",
    "lat": "55.479790",
    "lon": "37.397064",
    "deu": "14"
  },
  {
    "addr": "улица Александры Монаховой, 85А",
    "road": "ТиНАО, Улица Александры Монаховой (доп. объемы)",
    "id": "1115934574",
    "note": "",
    "title": "ДЭУ-15 · Метро Потапово",
    "area": 6795.0,
    "desc": "<b>ДЭУ</b> — 15<br><b>Площадь проезжей части ОРП</b> — 6 795,00 м²<br><b>Станция и ОРП</b> — Конечная станция &quot; Метро Потапово&quot;<br><b>Адрес</b> — улица Александры Монаховой, 85А<br><b>ID ОДХ</b> — 1115934574<br><b>ОДХ</b> — ТиНАО, Улица Александры Монаховой (доп. объемы)<br><b>Раздел</b> — ТиНАО (объекты во временной эксплуатации) · № 1<br><b>Координаты</b> — 55.551401, 37.489768<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/111593457400001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?l=sat%2Cskl&amp;ll=37.489339%2C55.552125&amp;mode=whatshere&amp;utm_source=main_stripe_big&amp;whatshere%5Bpoint%5D=37.489768%2C55.551401&amp;whatshere%5Bzoom%5D=17&amp;z=17\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.551401,37.489768\">Маршрут в Google Картах</a>",
    "color": "0288D1",
    "lat": "55.551401",
    "lon": "37.489768",
    "deu": "15"
  },
  {
    "addr": "район Вороново, деревня Каменка, Центральная улица, 10Б",
    "road": "А-101 «Москва-Малоярославец-Рославль» км 49 000 - 81 152 (А-130)",
    "id": "1253234490",
    "note": "",
    "title": "ДЭУ-16 · Каменка",
    "area": 676.13,
    "desc": "<b>ДЭУ</b> — 16<br><b>Площадь проезжей части ОРП</b> — 676,13 м²<br><b>Адрес</b> — район Вороново, деревня Каменка, Центральная улица, 10Б<br><b>ID ОДХ</b> — 1253234490<br><b>ОДХ</b> — А-101 «Москва-Малоярославец-Рославль» км 49 000 - 81 152 (А-130)<br><b>Раздел</b> — Дороги · № 1<br><b>Координаты</b> — 55.219611, 36.992186<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/125323449000001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?l=sat%2Cskl&amp;ll=36.992392%2C55.219606&amp;mode=whatshere&amp;utm_source=main_stripe_big&amp;whatshere%5Bpoint%5D=36.992186%2C55.219611&amp;whatshere%5Bzoom%5D=20&amp;z=20\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.219611,36.992186\">Маршрут в Google Картах</a>",
    "color": "0288D1",
    "lat": "55.219611",
    "lon": "36.992186",
    "deu": "16"
  },
  {
    "addr": "Каширское шоссе, вл7 (метро Каширская)",
    "road": "Проезд от пр. Андропова до Каширского ш. у ст. м. Каширская (северный вестибюль)",
    "id": "12345244",
    "note": "",
    "title": "ДЭУ-19 · Каширская, вл. 7",
    "area": 2565.38,
    "desc": "<b>ДЭУ</b> — 19<br><b>Площадь проезжей части ОРП</b> — 2 565,38 м²<br><b>Станция и ОРП</b> — Конечная станция &quot;Каширская, вл. 7&quot;<br><b>Адрес</b> — Каширское шоссе, вл7 (метро Каширская)<br><b>ID ОДХ</b> — 12345244<br><b>ОДХ</b> — Проезд от пр. Андропова до Каширского ш. у ст. м. Каширская (северный вестибюль)<br><b>Раздел</b> — Москва · № 1<br><b>Координаты</b> — 55.655498, 37.650940<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/130558474900001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?l=sat%2Cskl&amp;ll=37.650640%2C55.655492&amp;mode=whatshere&amp;utm_source=main_stripe_big&amp;whatshere%5Bpoint%5D=37.650940%2C55.655498&amp;whatshere%5Bzoom%5D=19&amp;z=19\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.655498,37.650940\">Маршрут в Google Картах</a>",
    "color": "0288D1",
    "lat": "55.655498",
    "lon": "37.650940",
    "deu": "19"
  },
  {
    "addr": "Холмогорская улица, вл.1, на примыкании Холмогорской улицы",
    "road": "Ярославское шоссе",
    "id": "119618",
    "note": "",
    "title": "ДЭУ-29 · Холмогорская улица",
    "area": 6592.04,
    "desc": "<b>ДЭУ</b> — 29<br><b>Площадь проезжей части ОРП</b> — 6 592,04 м²<br><b>Станция и ОРП</b> — Конечная станция &quot;Холмогорская улица&quot;<br><b>Адрес</b> — Холмогорская улица, вл.1, на примыкании Холмогорской улицы<br><b>ID ОДХ</b> — 119618<br><b>ОДХ</b> — Ярославское шоссе<br><b>Раздел</b> — Москва · № 2<br><b>Координаты</b> — 55.879809, 37.720966<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/111441312500001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?l=sat%2Cskl&amp;ll=37.721312%2C55.879670&amp;mode=whatshere&amp;utm_source=main_stripe_big&amp;whatshere%5Bpoint%5D=37.720966%2C55.879809&amp;whatshere%5Bzoom%5D=19&amp;z=19\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.879809,37.720966\">Маршрут в Google Картах</a>",
    "color": "0288D1",
    "lat": "55.879809",
    "lon": "37.720966",
    "deu": "29"
  },
  {
    "addr": "Рижская площадь вл. 7",
    "road": "Объездная дорога на проспекте Мира отстойно-разворотной площадки",
    "id": "121581",
    "note": "",
    "title": "ДЭУ-29 · Рижская",
    "area": 3704.7,
    "desc": "<b>ДЭУ</b> — 29<br><b>Площадь проезжей части ОРП</b> — 3 704,70 м²<br><b>Станция и ОРП</b> — Конечная станция &quot;Рижская&quot;<br><b>Адрес</b> — Рижская площадь вл. 7<br><b>ID ОДХ</b> — 121581<br><b>ОДХ</b> — Объездная дорога на проспекте Мира отстойно-разворотной площадки<br><b>Раздел</b> — Москва · № 3<br><b>Координаты</b> — 55.797017, 37.633034<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/129152493500001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?l=sat%2Cskl&amp;ll=37.633956%2C55.796690&amp;mode=whatshere&amp;utm_source=main_stripe_big&amp;whatshere%5Bpoint%5D=37.633034%2C55.797017&amp;whatshere%5Bzoom%5D=19&amp;z=19\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.797017,37.633034\">Маршрут в Google Картах</a>",
    "color": "0288D1",
    "lat": "55.797017",
    "lon": "37.633034",
    "deu": "29"
  },
  {
    "addr": "Беломорская ул., дом 1Вс1",
    "road": "Беломорская развязка",
    "id": "119614",
    "note": "",
    "title": "ДЭУ-28 · Беломорская",
    "area": 793.64,
    "desc": "<b>ДЭУ</b> — 28<br><b>Площадь проезжей части ОРП</b> — 793,64 м²<br><b>Станция и ОРП</b> — Конечная станция &quot;Беломорская&quot;<br><b>Адрес</b> — Беломорская ул., дом 1Вс1<br><b>ID ОДХ</b> — 119614<br><b>ОДХ</b> — Беломорская развязка<br><b>Раздел</b> — Москва · № 4<br><b>Координаты</b> — 55.863042, 37.467931<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/111567176800001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?l=sat%2Cskl&amp;ll=37.468021%2C55.863010&amp;mode=whatshere&amp;utm_source=main_stripe_big&amp;whatshere%5Bpoint%5D=37.467931%2C55.863042&amp;whatshere%5Bzoom%5D=20&amp;z=20\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.863042,37.467931\">Маршрут в Google Картах</a>",
    "color": "0288D1",
    "lat": "55.863042",
    "lon": "37.467931",
    "deu": "28"
  },
  {
    "addr": "Варшавское ш., дом 87Б",
    "road": "ТПУ Варшавская АвД города Москвы",
    "id": "672282811",
    "note": "",
    "title": "ДЭУ-12юг · Варшавская",
    "area": 4351.91,
    "desc": "<b>ДЭУ</b> — 12юг<br><b>Площадь проезжей части ОРП</b> — 4 351,91 м²<br><b>Станция и ОРП</b> — Конечная станция &quot;Варшавская&quot;<br><b>Адрес</b> — Варшавское ш., дом 87Б<br><b>ID ОДХ</b> — 672282811<br><b>ОДХ</b> — ТПУ Варшавская АвД города Москвы<br><b>Раздел</b> — Москва · № 5<br><b>Координаты</b> — 55.653700, 37.621516<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/127296861700001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?l=sat%2Cskl&amp;ll=37.621487%2C55.653608&amp;mode=whatshere&amp;utm_source=main_stripe_big&amp;whatshere%5Bpoint%5D=37.621516%2C55.653700&amp;whatshere%5Bzoom%5D=19&amp;z=19\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.653700,37.621516\">Маршрут в Google Картах</a>",
    "color": "0288D1",
    "lat": "55.653700",
    "lon": "37.621516",
    "deu": "12юг"
  },
  {
    "addr": "Дмитровское шоссе, 114Ас1",
    "road": "Дмитровское шоссе",
    "id": "119433",
    "note": "",
    "title": "ДЭУ-4 · Дмитровское шоссе, 114Ас1",
    "area": 2468.85,
    "desc": "<b>ДЭУ</b> — 4<br><b>Площадь проезжей части ОРП</b> — 2 468,85 м²<br><b>Адрес</b> — Дмитровское шоссе, 114Ас1<br><b>ID ОДХ</b> — 119433<br><b>ОДХ</b> — Дмитровское шоссе<br><b>Раздел</b> — Москва · № 6<br><b>Координаты</b> — 55.899259, 37.544322<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/120684661800001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?ll=37.544306%2C55.899096&amp;mode=whatshere&amp;utm_source=main_stripe_big&amp;whatshere%5Bpoint%5D=37.544322%2C55.899259&amp;whatshere%5Bzoom%5D=18.72&amp;z=18.72\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.899259,37.544322\">Маршрут в Google Картах</a>",
    "color": "0288D1",
    "lat": "55.899259",
    "lon": "37.544322",
    "deu": "4"
  },
  {
    "addr": "площадь Савёловского Вокзала, 2",
    "road": "Савеловский вокзал (площадь)",
    "id": "119404",
    "note": "не нужно",
    "title": "ДЭУ-4 · Савёловский вокзал",
    "area": 5237.6,
    "desc": "<b>ДЭУ</b> — 4<br><b>Площадь проезжей части ОРП</b> — 5 237,60 м²<br><b>Примечание</b> — не нужно<br><b>Адрес</b> — площадь Савёловского Вокзала, 2<br><b>ID ОДХ</b> — 119404<br><b>ОДХ</b> — Савеловский вокзал (площадь)<br><b>Раздел</b> — Москва · № 7<br><b>Координаты</b> — 55.793735, 37.588069<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/97995642500001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?indoorLevel=1&amp;ll=37.588697%2C55.793659&amp;mode=whatshere&amp;utm_source=main_stripe_big&amp;whatshere%5Bpoint%5D=37.588069%2C55.793735&amp;whatshere%5Bzoom%5D=18.52&amp;z=18.52\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.793735,37.588069\">Маршрут в Google Картах</a>",
    "color": "757575",
    "lat": "55.793735",
    "lon": "37.588069",
    "deu": "4"
  },
  {
    "addr": "напротив Большой Академической улицы, 81",
    "road": "Большая Академическая улица",
    "id": "10002172",
    "note": "",
    "title": "ДЭУ-8 · Большая Академическая, 81",
    "area": 747.96,
    "desc": "<b>ДЭУ</b> — 8<br><b>Площадь проезжей части ОРП</b> — 747,96 м²<br><b>Адрес</b> — напротив Большой Академической улицы, 81<br><b>ID ОДХ</b> — 10002172<br><b>ОДХ</b> — Большая Академическая улица<br><b>Раздел</b> — Москва · № 8<br><b>Координаты</b> — 55.843878, 37.559352<br><br><a href=\"https://reestr-ogh.mos.ru/ogh/129975929700001\">АСУ ОДС</a> · <a href=\"https://yandex.ru/maps/213/moscow/?l=sat&amp;ll=37.559516%2C55.844017&amp;mode=whatshere&amp;rl=37.559352%2C55.843878&amp;utm_source=main_stripe_big&amp;whatshere%5Bpoint%5D=37.559352%2C55.843878&amp;whatshere%5Bzoom%5D=19&amp;z=19\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.843878,37.559352\">Маршрут в Google Картах</a>",
    "color": "0288D1",
    "lat": "55.843878",
    "lon": "37.559352",
    "deu": "8"
  },
  {
    "addr": "Москва, Волоколамское  шоссе, д.80 к.1",
    "road": "",
    "id": "",
    "note": "",
    "title": "ОРП · Больница МПС",
    "area": null,
    "desc": "<b>ДЭУ</b> — не указано<br><b>Площадь проезжей части ОРП</b> — не указана<br><b>Станция и ОРП</b> — Конечная станция &quot;Больница МПС&quot;<br><b>Адрес</b> — Москва, Волоколамское  шоссе, д.80 к.1<br><b>ID ОДХ</b> — не указан<br><b>ОДХ</b> — не указан<br><b>Раздел</b> — Москва<br><b>Координаты</b> — 55.817992, 37.459729<br><br><a href=\"https://yandex.ru/maps/213/moscow/house/volokolamskoye_shosse_80k1/Z04YcgJpTkcOQFtvfXRwdnVqZg==/?l=stv%2Csta&amp;ll=37.459625%2C55.817878&amp;z=18.07\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.817992,37.459729\">Маршрут в Google Картах</a>",
    "color": "C2185B",
    "lat": "55.817992",
    "lon": "37.459729",
    "deu": ""
  },
  {
    "addr": "Москва, Комсомольский Проспект, д. 3",
    "road": "",
    "id": "",
    "note": "",
    "title": "ОРП · Крымская",
    "area": null,
    "desc": "<b>ДЭУ</b> — не указано<br><b>Площадь проезжей части ОРП</b> — не указана<br><b>Станция и ОРП</b> — Конечная станция &quot;Крымская&quot;<br><b>Адрес</b> — Москва, Комсомольский Проспект, д. 3<br><b>ID ОДХ</b> — не указан<br><b>ОДХ</b> — не указан<br><b>Раздел</b> — Москва<br><b>Координаты</b> — 55.733271, 37.593161<br><br><a href=\"https://yandex.ru/maps/213/moscow/?ll=37.593096%2C55.732928&amp;mode=search&amp;sll=37.593161%2C55.733271&amp;text=55.733271%2C37.593161&amp;z=18.44\">Яндекс Карты</a> · <a href=\"https://www.google.com/maps/dir/?api=1&amp;destination=55.733271,37.593161\">Маршрут в Google Картах</a>",
    "color": "C2185B",
    "lat": "55.733271",
    "lon": "37.593161",
    "deu": ""
  }
];
  const mid='1r6Op8AM8oXurqn3HLrCF5Fg24ZSajPM';
  const url='https://www.google.com/maps/d/';
  let requested=new URLSearchParams(location.search).get('orp')==='1' && location.hash==='#maps';
  function remember(value) {
    requested=value;
    const u=new URL(location.href);
    if(value) u.searchParams.set('orp','1'); else u.searchParams.delete('orp');
    if(u.href!==location.href) history.replaceState(history.state,'',u);
  }
  function setup(){
    const tabs=document.querySelector('main .v2-map-tabs');
    if(!tabs || tabs.querySelector('[data-orp]')) return;
    const panel=tabs.parentElement.querySelector('.v2-map-panel');
    if(!panel) return;
    const b=document.createElement('button');
    b.type='button';b.dataset.orp='1';b.textContent='ОРП';tabs.append(b);
    const host=document.createElement('section');
    host.hidden=true;panel.after(host);
    const root=host.attachShadow({mode:'open'});
    let prev,old;
    function close(){
      if(host.hidden)return;
      remember(false);
      panel.style.display=old;
      prev?.classList.add('active');b.classList.remove('active');
      host.hidden=true;root.replaceChildren();
    }
    tabs.addEventListener('click',e=>{if(e.target.closest('button') && !b.contains(e.target))close()},true);
    b.onclick=()=>{
      if(!host.hidden)return;
      remember(true);old=panel.style.display;panel.style.display='none';
      prev=tabs.querySelector('button.active');prev?.classList.remove('active');
      b.classList.add('active');host.hidden=false;
      draw(root);
    };
    if(requested && location.hash==='#maps')b.click();
  }
  addEventListener('hashchange',()=>{if(location.hash!=='#maps' && requested)remember(false);setup()});
  new MutationObserver(setup).observe(document.body,{childList:true,subtree:true});
  setup();
  function draw(root){
    root.innerHTML=`<style>
    :host{display:block;background:white;color:#16324a;border-radius:16px;border:1px solid #dce6ee;padding:16px;font:14px/1.45 system-ui;min-width:0}
    :host([hidden]){display:none}*{box-sizing:border-box}h2{font-size:20px;margin:0 auto 0 0}
    header,nav{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px}
    button,select,input{font:inherit;background:#fff;border:1px solid #cad9e5;border-radius:9px;color:inherit;padding:9px 12px}button,select,tr[tabindex]{cursor:pointer}
    input{flex:1;min-width:160px}a{color:#006caa;font-weight:600}small{color:#506577;font-size:13px}
    main{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}
    iframe{display:block;width:100%;height:520px;border:0;border-radius:12px;background:#edf4f7}
    aside{height:520px;display:flex;flex-direction:column;min-width:0}
    div{overflow:auto;border:1px solid #dfebf0;border-radius:10px}table{border-collapse:collapse;width:100%;text-align:left;font-size:13px}
    th,td{padding:10px 8px;border-bottom:1px solid #dfebf0;vertical-align:top}
    th{position:sticky;top:0;background:#edf4f9}td:last-child,th:last-child{text-align:right;white-space:nowrap}
    tr:hover,tr[aria-selected=true]{background:#e1f2ff}td small,strong{display:block}strong{color:#9a4512}
    article{overflow:auto;max-height:50%;flex:none;padding:12px;background:#f2f8fc;border-radius:10px;margin-top:8px}article button{float:right;padding:2px 8px}
    @media(max-width:950px){main{grid-template-columns:100%}iframe{height:36vh}aside{height:65vh}:host{padding:10px}th,td{padding:8px 4px}table{font-size:12px}}
    </style>
    <header><h2>Отстойно-разворотные площадки</h2><a href="${url}viewer?mid=${mid}" target="_blank" rel="noopener">Открыть карту в Google ↗</a></header>
    <nav><input type="search" placeholder="Станция, адрес или ID ОДХ" aria-label="Поиск ОРП"><select aria-label="ДЭУ"><option value="all">Все ДЭУ</option></select><button>Вся карта</button></nav>
    <nav><b role="status"></b><small>Фильтр действует на таблицу. Выберите строку для приближения.</small></nav>
    <main><iframe title="Карта ОРП" allowfullscreen></iframe><aside><div><table><thead><tr><th>ДЭУ</th><th>ОРП и адрес</th><th>Площадь, м²</th></tr></thead><tbody></tbody></table></div><article hidden></article></aside></main>`;
    const get=s=>root.querySelector(s),q=get('input'),f=get('select'),map=get('iframe'),card=get('article'),body=get('tbody');
    const fmt=x=>x.toLocaleString('ru-RU',{minimumFractionDigits:2,maximumFractionDigits:2});
    const norm=x=>x.toLowerCase().replaceAll('ё','е').trim();
    for(const d of [...new Set(data.map(x=>x.deu))].sort((a,b)=>a.localeCompare(b,'ru',{numeric:true})))f.add(new Option(d?'ДЭУ-'+d:'Без ДЭУ',d));
    let selected;
    function reset(){
      map.src=url+'embed?mid='+mid;
      selected?.removeAttribute('aria-selected');selected=null;card.hidden=true;
    }
    function render(){
      if(selected)reset();
      const rows=data.filter(x=>(f.value==='all'||x.deu===f.value)&&norm([x.title,x.addr,x.road,x.id,x.note].join(' ')).includes(norm(q.value)));
      const known=rows.filter(x=>x.area!=null);
      get('[role=status]').textContent='Показано '+rows.length+' из '+data.length+(known.length?' · '+fmt(known.reduce((s,x)=>s+x.area,0))+' м²':'')+(known.length<rows.length?' · без площади: '+(rows.length-known.length):'');
      body.replaceChildren();
      for(const x of rows){
        const tr=body.insertRow();tr.tabIndex=0;
        tr.insertCell().textContent=x.deu||'—';
        const td=tr.insertCell();
        td.innerHTML='<b>'+x.title.split(' · ').slice(1).join(' · ')+'</b><small>'+x.addr+'</small>'+(x.note?'<strong>'+x.note+'</strong>':'');
        tr.insertCell().textContent=x.area==null?'—':fmt(x.area);
        tr.onclick=()=>{
          selected?.removeAttribute('aria-selected');selected=tr;tr.setAttribute('aria-selected','true');
          card.innerHTML='<button aria-label="Закрыть">×</button><b>'+x.title+'</b><br>'+x.desc.replaceAll('<a ','<a target="_blank" rel="noopener" ');
          card.hidden=false;card.scrollTop=0;card.querySelector('button').onclick=reset;
          map.src='https://www.google.com/maps?q='+x.lat+','+x.lon+'&z=17&output=embed';
          tr.scrollIntoView({block:'nearest'});
        };
        tr.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tr.click()}};
      }
    }
    q.oninput=f.onchange=render;get('nav button').onclick=reset;reset();render();
  }
})();
