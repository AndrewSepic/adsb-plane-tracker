import { WebSocketServer } from 'ws';

const BASE_URL = 'https://api.adsb.lol';
const point = [-73.20901, 44.47307]


const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', function connection(ws) {
	console.log("Someone connected!")
  	
	ws.on('error', console.error);

	ws.on('message', function message(data) {
		console.log('received: %s', data);
	});

	let polling = false
	setInterval(async() => {
		if(polling) return
		polling = true

		try {
			const res = await fetch(`${BASE_URL}/v2/point/${point[1]}/${point[0]}/50`)
			if (!res.ok) {
				console.error("Problem getting data. Response status:", res.status)
			}
			const json = await res.json()
			console.log("There are ", json.ac.length, " planes in the air near you")
			ws.send(JSON.stringify(json));
		
		} catch(err) {
			console.error("Error:", err)
		} finally {
			polling = false
		}

	}, 10000)

	ws.on('close', function close() {
		console.log('disconnected');
	});
});



