import axios from 'axios';
import type { JikanAnime } from '../types/jikan-types';

export const JikanAllAnime = async (): Promise<JikanAnime[]> => {
    try {
        const res = await axios.get<{ data: JikanAnime[] }>("https://api.jikan.moe/v4/anime")

        return res.data.data;
    } catch (error) {
        console.error('something went wrong', error)
        throw error
    }
}