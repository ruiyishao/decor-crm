export type Database = {
  public: {
    Tables: {
      customers: {
        Row: {
          id: string;
          name: string;
          phone: string;
          email: string | null;
          address: string | null;
          source: 'online' | 'offline' | 'referral' | 'other';
          status: 'new' | 'contacted' | 'interested' | 'negotiating' | 'signed' | 'lost';
          budget: number | null;
          house_type: string | null;
          area: number | null;
          tags: string[];
          intent_score: number | null;
          ai_profile: Json | null;
          created_at: string;
          updated_at: string;
          last_contact_at: string | null;
        };
        Insert: {
          id?: string;
          name: string;
          phone: string;
          email?: string | null;
          address?: string | null;
          source?: 'online' | 'offline' | 'referral' | 'other';
          status?: 'new' | 'contacted' | 'interested' | 'negotiating' | 'signed' | 'lost';
          budget?: number | null;
          house_type?: string | null;
          area?: number | null;
          tags?: string[];
          intent_score?: number | null;
          ai_profile?: Json | null;
          created_at?: string;
          updated_at?: string;
          last_contact_at?: string | null;
        };
        Update: {
          id?: string;
          name?: string;
          phone?: string;
          email?: string | null;
          address?: string | null;
          source?: 'online' | 'offline' | 'referral' | 'other';
          status?: 'new' | 'contacted' | 'interested' | 'negotiating' | 'signed' | 'lost';
          budget?: number | null;
          house_type?: string | null;
          area?: number | null;
          tags?: string[];
          intent_score?: number | null;
          ai_profile?: Json | null;
          created_at?: string;
          updated_at?: string;
          last_contact_at?: string | null;
        };
      };
      follow_ups: {
        Row: {
          id: string;
          customer_id: string;
          type: 'call' | 'wechat' | 'meeting' | 'visit' | 'other';
          content: string;
          summary: string | null;
          sentiment: 'positive' | 'neutral' | 'negative' | null;
          next_action: string | null;
          next_follow_up_at: string | null;
          created_by: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          customer_id: string;
          type: 'call' | 'wechat' | 'meeting' | 'visit' | 'other';
          content: string;
          summary?: string | null;
          sentiment?: 'positive' | 'neutral' | 'negative' | null;
          next_action?: string | null;
          next_follow_up_at?: string | null;
          created_by: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          customer_id?: string;
          type?: 'call' | 'wechat' | 'meeting' | 'visit' | 'other';
          content?: string;
          summary?: string | null;
          sentiment?: 'positive' | 'neutral' | 'negative' | null;
          next_action?: string | null;
          next_follow_up_at?: string | null;
          created_by?: string;
          created_at?: string;
        };
      };
      projects: {
        Row: {
          id: string;
          customer_id: string;
          name: string;
          address: string;
          area: number;
          budget: number;
          status: 'planning' | 'designing' | 'materials' | 'construction' | 'inspection' | 'completed';
          start_date: string | null;
          end_date: string | null;
          progress: number;
          phases: Json;
          materials: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          customer_id: string;
          name: string;
          address: string;
          area: number;
          budget: number;
          status?: 'planning' | 'designing' | 'materials' | 'construction' | 'inspection' | 'completed';
          start_date?: string | null;
          end_date?: string | null;
          progress?: number;
          phases?: Json;
          materials?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          customer_id?: string;
          name?: string;
          address?: string;
          area?: number;
          budget?: number;
          status?: 'planning' | 'designing' | 'materials' | 'construction' | 'inspection' | 'completed';
          start_date?: string | null;
          end_date?: string | null;
          progress?: number;
          phases?: Json;
          materials?: Json;
          created_at?: string;
          updated_at?: string;
        };
      };
      contracts: {
        Row: {
          id: string;
          project_id: string;
          customer_id: string;
          contract_no: string;
          amount: number;
          signed_at: string | null;
          start_date: string | null;
          end_date: string | null;
          payment_terms: Json;
          status: 'draft' | 'sent' | 'signed' | 'active' | 'completed' | 'cancelled';
          file_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          customer_id: string;
          contract_no: string;
          amount: number;
          signed_at?: string | null;
          start_date?: string | null;
          end_date?: string | null;
          payment_terms?: Json;
          status?: 'draft' | 'sent' | 'signed' | 'active' | 'completed' | 'cancelled';
          file_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          project_id?: string;
          customer_id?: string;
          contract_no?: string;
          amount?: number;
          signed_at?: string | null;
          start_date?: string | null;
          end_date?: string | null;
          payment_terms?: Json;
          status?: string;
          file_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
};

type Json = string | number | boolean | null | { [key: string]: Json } | Json[];
