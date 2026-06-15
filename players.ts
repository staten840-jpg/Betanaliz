import type { Player } from "@/types";

export const PLAYERS: Record<string, Player> = {
  "Ederson":     { pos:"GK", rating:88, price:"€25M", age:30, nat:"🇧🇷", clubs:["Atletico MG","Benfica","Man City"], started:"Man City (2017)", caps:30 },
  "Walker":      { pos:"RB", rating:83, price:"€15M", age:34, nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿", clubs:["Sheffield Utd","Tottenham","Man City"], started:"Sheffield Utd (2009)", caps:80 },
  "Ruben Dias":  { pos:"CB", rating:87, price:"€70M", age:27, nat:"🇵🇹", clubs:["Benfica","Man City"], started:"Benfica (2017)", caps:50 },
  "Akanji":      { pos:"CB", rating:83, price:"€17M", age:29, nat:"🇨🇭", clubs:["Basel","Dortmund","Man City"], started:"Basel (2015)", caps:40 },
  "Gvardiol":    { pos:"LB", rating:85, price:"€90M", age:22, nat:"🇭🇷", clubs:["Dinamo Zagreb","Leipzig","Man City"], started:"Dinamo Zagreb (2020)", caps:35 },
  "Rodri":       { pos:"DM", rating:91, price:"€120M", age:28, nat:"🇪🇸", clubs:["Villarreal","Atletico","Man City"], started:"Villarreal (2015)", caps:55 },
  "De Bruyne":   { pos:"CM", rating:91, price:"€80M", age:33, nat:"🇧🇪", clubs:["Genk","Chelsea","Wolfsburg","Man City"], started:"Genk (2008)", caps:95 },
  "Bernardo":    { pos:"CM", rating:87, price:"€70M", age:30, nat:"🇵🇹", clubs:["Benfica","Monaco","Man City"], started:"Benfica (2012)", caps:65 },
  "Doku":        { pos:"LW", rating:83, price:"€60M", age:22, nat:"🇧🇪", clubs:["Anderlecht","Rennes","Man City"], started:"Anderlecht (2019)", caps:25 },
  "Foden":       { pos:"RW", rating:88, price:"€150M", age:24, nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿", clubs:["Man City"], started:"Man City (2017)", caps:40 },
  "Haaland":     { pos:"ST", rating:93, price:"€200M", age:24, nat:"🇳🇴", clubs:["Bryne","Molde","RB Salzburg","Dortmund","Man City"], started:"Bryne (2016)", caps:35 },
  "Raya":        { pos:"GK", rating:83, price:"€30M", age:29, nat:"🇪🇸", clubs:["Blackburn","Brentford","Arsenal"], started:"Blackburn (2013)", caps:5 },
  "Ben White":   { pos:"RB", rating:84, price:"€40M", age:27, nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿", clubs:["Brighton","Arsenal"], started:"Brighton (2019)", caps:8 },
  "Saliba":      { pos:"CB", rating:87, price:"€100M", age:23, nat:"🇫🇷", clubs:["Arsenal","Saint-Etienne","Nice","Marseille"], started:"Arsenal (2019)", caps:20 },
  "Gabriel":     { pos:"CB", rating:85, price:"€60M", age:27, nat:"🇧🇷", clubs:["Lille","Arsenal"], started:"Lille (2017)", caps:30 },
  "Zinchenko":   { pos:"LB", rating:82, price:"€30M", age:28, nat:"🇺🇦", clubs:["Shakhtar","Man City","Arsenal"], started:"Shakhtar (2015)", caps:60 },
  "Partey":      { pos:"DM", rating:83, price:"€20M", age:31, nat:"🇬🇭", clubs:["Atletico","Arsenal"], started:"Atletico (2012)", caps:50 },
  "Odegaard":    { pos:"CM", rating:88, price:"€120M", age:26, nat:"🇳🇴", clubs:["Stromsgodset","Real Madrid","Arsenal"], started:"Stromsgodset (2014)", caps:60 },
  "Rice":        { pos:"CM", rating:87, price:"€105M", age:26, nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿", clubs:["West Ham","Arsenal"], started:"West Ham (2017)", caps:50 },
  "Saka":        { pos:"RW", rating:88, price:"€150M", age:23, nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿", clubs:["Arsenal"], started:"Arsenal (2018)", caps:50 },
  "Martinelli":  { pos:"LW", rating:84, price:"€70M", age:23, nat:"🇧🇷", clubs:["Ituano","Arsenal"], started:"Ituano (2018)", caps:20 },
  "Havertz":     { pos:"ST", rating:83, price:"€65M", age:25, nat:"🇩🇪", clubs:["Leverkusen","Chelsea","Arsenal"], started:"Leverkusen (2018)", caps:45 },
  "Courtois":    { pos:"GK", rating:90, price:"€30M", age:32, nat:"🇧🇪", clubs:["Genk","Chelsea","Atletico","Real Madrid"], started:"Genk (2009)", caps:100 },
  "Carvajal":    { pos:"RB", rating:85, price:"€15M", age:32, nat:"🇪🇸", clubs:["Leverkusen","Real Madrid"], started:"Real Madrid (2010)", caps:70 },
  "Militao":     { pos:"CB", rating:86, price:"€70M", age:26, nat:"🇧🇷", clubs:["Porto","Real Madrid"], started:"Porto (2017)", caps:30 },
  "Alaba":       { pos:"CB", rating:84, price:"€10M", age:32, nat:"🇦🇹", clubs:["Bayern","Real Madrid"], started:"Bayern (2010)", caps:95 },
  "Mendy":       { pos:"LB", rating:83, price:"€20M", age:29, nat:"🇫🇷", clubs:["Le Havre","Marseille","Real Madrid"], started:"Le Havre (2014)", caps:10 },
  "Tchouameni":  { pos:"DM", rating:85, price:"€80M", age:24, nat:"🇫🇷", clubs:["Bordeaux","Monaco","Real Madrid"], started:"Bordeaux (2018)", caps:30 },
  "Valverde":    { pos:"CM", rating:87, price:"€120M", age:26, nat:"🇺🇾", clubs:["Penarol","Real Madrid"], started:"Penarol (2015)", caps:40 },
  "Kroos":       { pos:"CM", rating:88, price:"€10M", age:34, nat:"🇩🇪", clubs:["Bayern","Real Madrid"], started:"Bayern (2007)", caps:106 },
  "Bellingham":  { pos:"AM", rating:90, price:"€200M", age:21, nat:"🏴󠁧󠁢󠁥󠁮󠁧󠁿", clubs:["Birmingham","Dortmund","Real Madrid"], started:"Birmingham (2019)", caps:35 },
  "Vinicius Jr": { pos:"LW", rating:91, price:"€180M", age:24, nat:"🇧🇷", clubs:["Flamengo","Real Madrid"], started:"Flamengo (2017)", caps:25 },
  "Mbappe":      { pos:"ST", rating:93, price:"€180M", age:26, nat:"🇫🇷", clubs:["Monaco","PSG","Real Madrid"], started:"Monaco (2015)", caps:80 },
  "ter Stegen":  { pos:"GK", rating:89, price:"€25M", age:32, nat:"🇩🇪", clubs:["Monchengladbach","Barcelona"], started:"Monchengladbach (2009)", caps:30 },
  "Kounde":      { pos:"RB", rating:85, price:"€50M", age:26, nat:"🇫🇷", clubs:["Bordeaux","Sevilla","Barcelona"], started:"Bordeaux (2019)", caps:30 },
  "Araujo":      { pos:"CB", rating:86, price:"€80M", age:25, nat:"🇺🇾", clubs:["Boston River","Barcelona"], started:"Boston River (2019)", caps:30 },
  "Christensen": { pos:"CB", rating:82, price:"€10M", age:28, nat:"🇩🇰", clubs:["Chelsea","Barcelona"], started:"Chelsea (2012)", caps:60 },
  "Balde":       { pos:"LB", rating:83, price:"€50M", age:21, nat:"🇪🇸", clubs:["Barcelona B","Barcelona"], started:"Barcelona B (2021)", caps:10 },
  "Busquets":    { pos:"DM", rating:84, price:"€5M",  age:36, nat:"🇪🇸", clubs:["Barcelona","Inter Miami"], started:"Barcelona (2008)", caps:140 },
  "Pedri":       { pos:"CM", rating:88, price:"€120M", age:22, nat:"🇪🇸", clubs:["Las Palmas","Barcelona"], started:"Las Palmas (2019)", caps:30 },
  "Gavi":        { pos:"CM", rating:87, price:"€100M", age:20, nat:"🇪🇸", clubs:["Barcelona"], started:"Barcelona (2021)", caps:25 },
  "Yamal":       { pos:"RW", rating:87, price:"€200M", age:17, nat:"🇪🇸", clubs:["Barcelona"], started:"Barcelona (2023)", caps:15 },
  "Raphinha":    { pos:"LW", rating:85, price:"€55M", age:28, nat:"🇧🇷", clubs:["Rennes","Leeds","Barcelona"], started:"Rennes (2018)", caps:40 },
  "Lewandowski": { pos:"ST", rating:90, price:"€15M", age:36, nat:"🇵🇱", clubs:["Lech Poznan","Dortmund","Bayern","Barcelona"], started:"Lech Poznan (2005)", caps:140 },
};

export const LINEUPS: Record<string, {
  home: { formation: string; gk: string[]; def: string[]; mid: string[]; att: string[] };
  away: { formation: string; gk: string[]; def: string[]; mid: string[]; att: string[] };
}> = {
  "mci_ars": {
    home: { formation:"4-3-3", gk:["Ederson"], def:["Walker","Ruben Dias","Akanji","Gvardiol"], mid:["Rodri","De Bruyne","Bernardo"], att:["Foden","Haaland","Doku"] },
    away: { formation:"4-2-3-1", gk:["Raya"], def:["Ben White","Saliba","Gabriel","Zinchenko"], mid:["Partey","Rice","Odegaard"], att:["Saka","Havertz","Martinelli"] }
  },
  "rma_bar": {
    home: { formation:"4-3-1-2", gk:["Courtois"], def:["Carvajal","Militao","Alaba","Mendy"], mid:["Tchouameni","Valverde","Kroos"], att:["Bellingham","Vinicius Jr","Mbappe"] },
    away: { formation:"4-3-3", gk:["ter Stegen"], def:["Kounde","Araujo","Christensen","Balde"], mid:["Busquets","Pedri","Gavi"], att:["Yamal","Lewandowski","Raphinha"] }
  },
};
