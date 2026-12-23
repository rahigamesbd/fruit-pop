export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      admin_users: {
        Row: {
          created_at: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          role?: string
          user_id: string
        }
        Update: {
          created_at?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      leaderboard_entries: {
        Row: {
          country_code: string
          created_at: string
          id: number
          level: number
          nickname: string
          score: number
          score_submission_id: number | null
          stars: number
        }
        ComputedFields: never
        Insert: {
          country_code?: string
          created_at?: string
          id?: never
          level: number
          nickname: string
          score: number
          score_submission_id?: number | null
          stars: number
        }
        Update: {
          country_code?: string
          created_at?: string
          id?: never
          level?: number
          nickname?: string
          score?: number
          score_submission_id?: number | null
          stars?: number
        }
        Relationships: [
          {
            foreignKeyName: "leaderboard_entries_score_submission_id_fkey"
            columns: ["score_submission_id"]
            isOneToOne: true
            referencedRelation: "score_submissions"
            referencedColumns: ["id"]
          },
        ]
      }
      player_game_saves: {
        Row: {
          save_data: NonNullable<Json>
          saved_at: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          save_data?: NonNullable<Json>
          saved_at?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          save_data?: NonNullable<Json>
          saved_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      player_profiles: {
        Row: {
          avatar: string
          country_code: string
          created_at: string
          nickname: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          avatar?: string
          country_code?: string
          created_at?: string
          nickname: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar?: string
          country_code?: string
          created_at?: string
          nickname?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      royal_match_players: {
        Row: {
          nickname: string
          player_id: string
          room_code: string
          score: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          nickname: string
          player_id: string
          room_code: string
          score?: number
          updated_at?: string
        }
        Update: {
          nickname?: string
          player_id?: string
          room_code?: string
          score?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "royal_match_players_room_code_fkey"
            columns: ["room_code"]
            isOneToOne: false
            referencedRelation: "royal_match_rooms"
            referencedColumns: ["room_code"]
          },
        ]
      }
      royal_match_rooms: {
        Row: {
          created_at: string
          finished_at: string | null
          host_id: string
          room_code: string
          started_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          finished_at?: string | null
          host_id: string
          room_code: string
          started_at?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          finished_at?: string | null
          host_id?: string
          room_code?: string
          started_at?: string | null
          status?: string
        }
        Relationships: []
      }
      score_submissions: {
        Row: {
          country_code: string
          created_at: string
          id: number
          level: number
          nickname: string
          score: number
          stars: number
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          country_code: string
          created_at?: string
          id?: never
          level: number
          nickname: string
          score: number
          stars: number
          status?: string
          user_id: string
        }
        Update: {
          country_code?: string
          created_at?: string
          id?: never
          level?: number
          nickname?: string
          score?: number
          stars?: number
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      tournament_submissions: {
        Row: {
          best_combo: number
          country_code: string
          created_at: string
          id: number
          nickname: string
          score: number
          season: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          best_combo?: number
          country_code?: string
          created_at?: string
          id?: number
          nickname: string
          score: number
          season: string
          status?: string
          user_id: string
        }
        Update: {
          best_combo?: number
          country_code?: string
          created_at?: string
          id?: number
          nickname?: string
          score?: number
          season?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      leaderboard_rankings: {
        Row: {
          country_code: string | null
          created_at: string | null
          level: number | null
          nickname: string | null
          score: number | null
          stars: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
