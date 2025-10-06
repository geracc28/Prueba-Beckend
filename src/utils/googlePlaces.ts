import axios from 'axios';

export async function getPlaceDetails(placeId: string) {
    try{
        const apiKey = process.env.GOOGLE_API_KEY!;
        //console.log('🔑 API Key cargada:', apiKey ? apiKey.slice(0, 10) + '...' : 'NO CARGADA');
        const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&key=${apiKey}`;

        const {data} = await axios.get(url);
        // console.log(data);
        if (data.status !== 'OK'){
            throw new Error('Google API error: ${data.status}');
        }

        const result = data.result;
        const address = result.formatted_address;
        const lattitude = result.geometry.location.lat;
        const longitude = result.geometry.location.lng;

        return { address, lattitude, longitude };
    } catch (error) {
        console.error('Error al obtener datos de Google Places:', error);
        throw new Error('No se pudo obtener la información del lugar');
    }
}