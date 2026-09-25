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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      sonhomeu_evento_itens: {
        Row: {
          created_at: string
          descricao: string
          evento_id: string
          fornecedor: string | null
          id: string
          ordem: number
          secao: string
          valor: number
        }
        Insert: {
          created_at?: string
          descricao: string
          evento_id: string
          fornecedor?: string | null
          id?: string
          ordem?: number
          secao: string
          valor?: number
        }
        Update: {
          created_at?: string
          descricao?: string
          evento_id?: string
          fornecedor?: string | null
          id?: string
          ordem?: number
          secao?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "sonhomeu_evento_itens_evento_id_fkey"
            columns: ["evento_id"]
            isOneToOne: false
            referencedRelation: "sonhomeu_eventos"
            referencedColumns: ["id"]
          },
        ]
      }
      sonhomeu_eventos: {
        Row: {
          buque_incluso: boolean | null
          cadeiras_gazebo: string | null
          convidados: number | null
          created_at: string
          data_degustacao: string | null
          data_evento: string
          data_visita: string | null
          desconto: number
          espacos: string[]
          forma_pagamento: string | null
          homenageados: string | null
          horario_convite: string | null
          horario_final: string | null
          id: string
          inicio_cerimonia: string | null
          local_cerimonia: string | null
          mesa_marcada: boolean | null
          nome_contato: string | null
          observacoes: string | null
          som_cerimonia: string | null
          status: string
          tapete_cerimonia: string | null
          telefone: string | null
          tipo: string
          updated_at: string
          valor_bar_pessoa_extra: number | null
          valor_pessoa_extra: number | null
        }
        Insert: {
          buque_incluso?: boolean | null
          cadeiras_gazebo?: string | null
          convidados?: number | null
          created_at?: string
          data_degustacao?: string | null
          data_evento: string
          data_visita?: string | null
          desconto?: number
          espacos?: string[]
          forma_pagamento?: string | null
          homenageados?: string | null
          horario_convite?: string | null
          horario_final?: string | null
          id?: string
          inicio_cerimonia?: string | null
          local_cerimonia?: string | null
          mesa_marcada?: boolean | null
          nome_contato?: string | null
          observacoes?: string | null
          som_cerimonia?: string | null
          status?: string
          tapete_cerimonia?: string | null
          telefone?: string | null
          tipo: string
          updated_at?: string
          valor_bar_pessoa_extra?: number | null
          valor_pessoa_extra?: number | null
        }
        Update: {
          buque_incluso?: boolean | null
          cadeiras_gazebo?: string | null
          convidados?: number | null
          created_at?: string
          data_degustacao?: string | null
          data_evento?: string
          data_visita?: string | null
          desconto?: number
          espacos?: string[]
          forma_pagamento?: string | null
          homenageados?: string | null
          horario_convite?: string | null
          horario_final?: string | null
          id?: string
          inicio_cerimonia?: string | null
          local_cerimonia?: string | null
          mesa_marcada?: boolean | null
          nome_contato?: string | null
          observacoes?: string | null
          som_cerimonia?: string | null
          status?: string
          tapete_cerimonia?: string | null
          telefone?: string | null
          tipo?: string
          updated_at?: string
          valor_bar_pessoa_extra?: number | null
          valor_pessoa_extra?: number | null
        }
        Relationships: []
      }
      sonhomeu_fotos: {
        Row: {
          alt: string | null
          categoria: string
          created_at: string
          destaque: boolean
          id: string
          ordem: number
          storage_path: string
        }
        Insert: {
          alt?: string | null
          categoria: string
          created_at?: string
          destaque?: boolean
          id?: string
          ordem?: number
          storage_path: string
        }
        Update: {
          alt?: string | null
          categoria?: string
          created_at?: string
          destaque?: boolean
          id?: string
          ordem?: number
          storage_path?: string
        }
        Relationships: []
      }
      sonhomeu_imagens_site: {
        Row: {
          alt: string | null
          created_at: string
          slug: string
          storage_path: string
          updated_at: string
        }
        Insert: {
          alt?: string | null
          created_at?: string
          slug: string
          storage_path: string
          updated_at?: string
        }
        Update: {
          alt?: string | null
          created_at?: string
          slug?: string
          storage_path?: string
          updated_at?: string
        }
        Relationships: []
      }
      sonhomeu_user_roles: {
        Row: {
          created_at: string
          id: string
          role: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      sonhomeu_is_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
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
