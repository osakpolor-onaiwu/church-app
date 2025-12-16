export interface FetchDataResponse {
    total_count: number;
    size: number;
    data: any[];
    next_cursor?: string;   
    previous_cursor?: string;
}