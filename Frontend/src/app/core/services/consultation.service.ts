import { Injectable, inject } from '@angular/core';
import { API_ENDPOINTS } from '../constants/api-endpoints';
import { ApiService } from './api.service';

export interface CreateConsultationRequest {
  name: string;
  phone: string;
  service?: string | null;
  preferredDate?: string;
  preferredTime?: string;
  hasDispute?: 'yes' | 'no';
  disputeType?: string;
  disputeAudio?: File | null;
  audioDurationSeconds?: number | null;
}

export interface ConsultationRecord { _id: string; name: string; phone: string; status: string; }

@Injectable({ providedIn: 'root' })
export class ConsultationService {
  private api = inject(ApiService);
  create(body: CreateConsultationRequest) {
    // Keep ordinary consultation requests as JSON. Some deployed API instances
    // may not have the multipart audio middleware yet, and JSON is already the
    // established request format for bookings without an attached recording.
    if (!body.disputeAudio) {
      return this.api.post<{ consultation: ConsultationRecord; audioSaved?: boolean }>('/consultations', {
        name: body.name,
        phone: body.phone,
        ...(body.service ? { service: body.service } : {}),
        ...(body.preferredDate ? { preferredDate: body.preferredDate } : {}),
        ...(body.preferredTime ? { preferredTime: body.preferredTime } : {}),
        hasDispute: body.hasDispute ?? 'no',
        disputeType: body.disputeType ?? '',
      });
    }

    const payload = new FormData();
    payload.append('name', body.name);
    payload.append('phone', body.phone);
    if (body.service) payload.append('service', body.service);
    if (body.preferredDate) payload.append('preferredDate', body.preferredDate);
    if (body.preferredTime) payload.append('preferredTime', body.preferredTime);
    payload.append('hasDispute', body.hasDispute ?? 'no');
    payload.append('disputeType', body.disputeType ?? '');
    payload.append('audioDurationSeconds', String(body.audioDurationSeconds ?? ''));
    if (body.disputeAudio) payload.append('disputeAudio', body.disputeAudio, body.disputeAudio.name);
    return this.api.post<{ consultation: ConsultationRecord; audioSaved?: boolean }>('/consultations', payload);
  }
  list(q: Record<string, string | number | undefined> = {}) {
    return this.api.get<{ items: unknown[]; pagination: unknown }>(API_ENDPOINTS.consultations, q);
  }
  get(id: string) { return this.api.get<{ consultation: unknown }>(`${API_ENDPOINTS.consultations}/${id}`); }
  updateStatus(id: string, status: string) { return this.api.patch(`${API_ENDPOINTS.consultations}/${id}/status`, { status }); }
  remove(id: string) { return this.api.delete(`${API_ENDPOINTS.consultations}/${id}`); }
}
