const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

exports.getTasks = async (req, res) => {
  try {
    const tasks = await prisma.task.findMany();
    const tasksWithWiki = [];

    // Obtener clima una sola vez
    const weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=60.48551&longitude=22.16806&current_weather=true";
    const weatherRes = await fetch(weatherUrl);
    const weatherData = await weatherRes.json();

    const temperature = weatherData.current_weather.temperature;
    const unit = weatherData.current_weather_units.temperature;

    for (const task of tasks) {
      if (task.wikiSummary) {
        tasksWithWiki.push({
          ...task,
          temperature,
          unit
        });
        continue;
      }

      try {
        const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(task.title)}`;
        const response = await fetch(url);

        if (!response.ok) {
          tasksWithWiki.push({
            ...task,
            wikiSummary: "Wikipedia-kuvauksen haku epäonnistui HTTP-koodilla: " + response.status,
            temperature,
            unit
          });
          continue;
        }

        const data = await response.json();
        const summary = data.extract || null;

        const updatedTask = await prisma.task.update({
          where: { id: task.id },
          data: { wikiSummary: summary },
        });

        tasksWithWiki.push({
          ...updatedTask,
          temperature,
          unit
        });

      } catch (err) {
        tasksWithWiki.push({ ...task, wikiSummary: null, temperature, unit });
      }
    }

    res.json(tasksWithWiki);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};