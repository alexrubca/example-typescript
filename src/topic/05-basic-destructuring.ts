interface AudioPlayer {
    audioVolume: number;
    songDuration: number;
    song: string;
    details: Details;
};

interface Details {
    author: string;
    year: number;
}

const audioPlayer: AudioPlayer = {
    audioVolume: 90,
    songDuration: 36,
    song: "Mess",
    details: {
        author: "Ed Sheeran",
        year: 2015
    }
}

const { details: { author } } = audioPlayer;

// console.log('Author', author);

const dbz: string[] = ['Goku', 'Vegeta', 'Trunks'];
const [ , , p3 = "Not found" ] = dbz;

console.log('Personaje 3:', p3);


export {}; // Make it a module