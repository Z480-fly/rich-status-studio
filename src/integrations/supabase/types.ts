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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      app_sessions: {
        Row: {
          created_at: string
          discord_user_id: string
          expires_at: string
          token: string
        }
        Insert: {
          created_at?: string
          discord_user_id: string
          expires_at?: string
          token: string
        }
        Update: {
          created_at?: string
          discord_user_id?: string
          expires_at?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "app_sessions_discord_user_id_fkey"
            columns: ["discord_user_id"]
            isOneToOne: false
            referencedRelation: "discord_accounts"
            referencedColumns: ["discord_user_id"]
          },
        ]
      }
      chat_blocks: {
        Row: {
          blocked_id: string
          owner_id: string
        }
        Insert: {
          blocked_id: string
          owner_id: string
        }
        Update: {
          blocked_id?: string
          owner_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_blocks_blocked_id_fkey"
            columns: ["blocked_id"]
            isOneToOne: false
            referencedRelation: "chat_users"
            referencedColumns: ["discord_user_id"]
          },
          {
            foreignKeyName: "chat_blocks_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "chat_users"
            referencedColumns: ["discord_user_id"]
          },
        ]
      }
      chat_messages: {
        Row: {
          body: string
          created_at: string
          id: string
          read_at: string | null
          recipient_id: string
          sender_id: string
        }
        Insert: {
          body: string
          created_at?: string
          id?: string
          read_at?: string | null
          recipient_id: string
          sender_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          read_at?: string | null
          recipient_id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_recipient_id_fkey"
            columns: ["recipient_id"]
            isOneToOne: false
            referencedRelation: "chat_users"
            referencedColumns: ["discord_user_id"]
          },
          {
            foreignKeyName: "chat_messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "chat_users"
            referencedColumns: ["discord_user_id"]
          },
        ]
      }
      chat_users: {
        Row: {
          discord_name: string
          discord_user_id: string
          display_name: string
          updated_at: string
        }
        Insert: {
          discord_name: string
          discord_user_id: string
          display_name: string
          updated_at?: string
        }
        Update: {
          discord_name?: string
          discord_user_id?: string
          display_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      discord_accounts: {
        Row: {
          access_token: string
          created_at: string
          discord_user_id: string
          expires_at: string
          refresh_token: string
          scope: string | null
          updated_at: string
          username: string | null
        }
        Insert: {
          access_token: string
          created_at?: string
          discord_user_id: string
          expires_at: string
          refresh_token: string
          scope?: string | null
          updated_at?: string
          username?: string | null
        }
        Update: {
          access_token?: string
          created_at?: string
          discord_user_id?: string
          expires_at?: string
          refresh_token?: string
          scope?: string | null
          updated_at?: string
          username?: string | null
        }
        Relationships: []
      }
      presence_sessions: {
        Row: {
          activity: Json | null
          created_at: string
          desired_state: string
          discord_user_id: string
          expires_at: string | null
          revision: number
          updated_at: string
          worker_heartbeat_at: string | null
          worker_message: string | null
          worker_state: string
        }
        Insert: {
          activity?: Json | null
          created_at?: string
          desired_state?: string
          discord_user_id: string
          expires_at?: string | null
          revision?: number
          updated_at?: string
          worker_heartbeat_at?: string | null
          worker_message?: string | null
          worker_state?: string
        }
        Update: {
          activity?: Json | null
          created_at?: string
          desired_state?: string
          discord_user_id?: string
          expires_at?: string | null
          revision?: number
          updated_at?: string
          worker_heartbeat_at?: string | null
          worker_message?: string | null
          worker_state?: string
        }
        Relationships: [
          {
            foreignKeyName: "presence_sessions_discord_user_id_fkey"
            columns: ["discord_user_id"]
            isOneToOne: true
            referencedRelation: "discord_accounts"
            referencedColumns: ["discord_user_id"]
          },
        ]
      }
      presets: {
        Row: {
          accent: string
          created_at: string
          discord_user_id: string
          draft: Json
          emoji: string
          id: string
          name: string
          updated_at: string
        }
        Insert: {
          accent?: string
          created_at?: string
          discord_user_id: string
          draft: Json
          emoji?: string
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          accent?: string
          created_at?: string
          discord_user_id?: string
          draft?: Json
          emoji?: string
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          discord_user_id: string
          display_name: string
          handle: string
          published: boolean
          sections: Json
          tagline: string
          theme: Json
          updated_at: string
        }
        Insert: {
          discord_user_id: string
          display_name: string
          handle: string
          published?: boolean
          sections?: Json
          tagline?: string
          theme?: Json
          updated_at?: string
        }
        Update: {
          discord_user_id?: string
          display_name?: string
          handle?: string
          published?: boolean
          sections?: Json
          tagline?: string
          theme?: Json
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_discord_user_id_fkey"
            columns: ["discord_user_id"]
            isOneToOne: true
            referencedRelation: "discord_accounts"
            referencedColumns: ["discord_user_id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      chat_inbox: {
        Args: { p_user: string }
        Returns: {
          body: string
          created_at: string
          discord_name: string
          display_name: string
          peer_id: string
          unread: number
        }[]
      }
      chat_send: {
        Args: { p_body: string; p_recipient: string; p_sender: string }
        Returns: string
      }
      chat_set_block: {
        Args: { p_blocked: boolean; p_owner: string; p_peer: string }
        Returns: undefined
      }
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
