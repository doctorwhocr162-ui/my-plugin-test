// Plugin "Minha Lista" para o Nuvio.
// Le o arquivo lista.json do seu GitHub e devolve os links que voce cadastrou.

var LISTA_URL = "https://raw.githubusercontent.com/doctorwhocr162-ui/my-plugin-test/refs/heads/main/lista.json";

async function getStreams(tmdbId, mediaType, seasonNum, episodeNum) {
  try {
    var resposta = await fetch(LISTA_URL + "?t=" + Date.now(), { redirect: "follow" });
    if (!resposta.ok) return [];
    var lista = await resposta.json();
    var id = String(tmdbId);
    var links = [];

    if (mediaType === "movie") {
      var filme = lista.filmes && lista.filmes[id];
      if (filme && filme.links) links = filme.links;
    } else {
      var serie = lista.series && lista.series[id];
      var chave = seasonNum + "x" + episodeNum;
      if (serie && serie.episodios && serie.episodios[chave]) {
        links = serie.episodios[chave];
      }
    }

    var streams = [];
    for (var i = 0; i < links.length; i++) {
      var item = links[i];
      if (!item || !item.url) continue;
      var qualidade = item.qualidade || "Unknown";
      var nome = item.nome || "Minha Lista";
      streams.push({
        name: "Minha Lista",
        title: qualidade === "Unknown" ? nome : nome + " " + qualidade,
        url: item.url,
        quality: qualidade,
        size: "Unknown",
        headers: {},
        subtitles: []
      });
    }
    return streams;
  } catch (e) {
    return [];
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { getStreams: getStreams };
} else {
  global.getStreams = getStreams;
}
