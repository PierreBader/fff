export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
    // Allows to automatically instantiate createClient with right options
    // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
    __InternalSupabase: {
        PostgrestVersion: "17.1";
    };
    graphql_public: {
        Tables: {
            [_ in never]: never;
        };
        Views: {
            [_ in never]: never;
        };
        Functions: {
            graphql: {
                Args: {
                    extensions?: Json;
                    operationName?: string;
                    query?: string;
                    variables?: Json;
                };
                Returns: Json;
            };
        };
        Enums: {
            [_ in never]: never;
        };
        CompositeTypes: {
            [_ in never]: never;
        };
    };
    public: {
        Tables: {
            entities: {
                Row: {
                    action_zone: string | null;
                    availability: string | null;
                    contact_email: string | null;
                    contact_phone: string | null;
                    cost_range: string | null;
                    created_at: string | null;
                    created_by: string | null;
                    description: string | null;
                    entity_type: string;
                    facebook_url: string | null;
                    id: string;
                    instagram_url: string | null;
                    is_approved: boolean | null;
                    lat: number | null;
                    lng: number | null;
                    name: string;
                    soundcloud_url: string | null;
                    updated_at: string | null;
                    website_url: string | null;
                    youtube_url: string | null;
                };
                ComputedFields: never;
                Insert: {
                    action_zone?: string | null;
                    availability?: string | null;
                    contact_email?: string | null;
                    contact_phone?: string | null;
                    cost_range?: string | null;
                    created_at?: string | null;
                    created_by?: string | null;
                    description?: string | null;
                    entity_type: string;
                    facebook_url?: string | null;
                    id?: string;
                    instagram_url?: string | null;
                    is_approved?: boolean | null;
                    lat?: number | null;
                    lng?: number | null;
                    name: string;
                    soundcloud_url?: string | null;
                    updated_at?: string | null;
                    website_url?: string | null;
                    youtube_url?: string | null;
                };
                Update: {
                    action_zone?: string | null;
                    availability?: string | null;
                    contact_email?: string | null;
                    contact_phone?: string | null;
                    cost_range?: string | null;
                    created_at?: string | null;
                    created_by?: string | null;
                    description?: string | null;
                    entity_type?: string;
                    facebook_url?: string | null;
                    id?: string;
                    instagram_url?: string | null;
                    is_approved?: boolean | null;
                    lat?: number | null;
                    lng?: number | null;
                    name?: string;
                    soundcloud_url?: string | null;
                    updated_at?: string | null;
                    website_url?: string | null;
                    youtube_url?: string | null;
                };
                Relationships: [
                    {
                        foreignKeyName: "entities_created_by_fkey";
                        columns: ["created_by"];
                        isOneToOne: false;
                        referencedRelation: "users";
                        referencedColumns: ["id"];
                    },
                ];
            };
            entity_proposals: {
                Row: {
                    created_at: string | null;
                    entity_data: NonNullable<Json>;
                    feedback: string | null;
                    id: string;
                    proposed_by: string;
                    reviewed_at: string | null;
                    reviewed_by: string | null;
                    status: string;
                };
                ComputedFields: never;
                Insert: {
                    created_at?: string | null;
                    entity_data: NonNullable<Json>;
                    feedback?: string | null;
                    id?: string;
                    proposed_by: string;
                    reviewed_at?: string | null;
                    reviewed_by?: string | null;
                    status?: string;
                };
                Update: {
                    created_at?: string | null;
                    entity_data?: NonNullable<Json>;
                    feedback?: string | null;
                    id?: string;
                    proposed_by?: string;
                    reviewed_at?: string | null;
                    reviewed_by?: string | null;
                    status?: string;
                };
                Relationships: [
                    {
                        foreignKeyName: "entity_proposals_proposed_by_fkey";
                        columns: ["proposed_by"];
                        isOneToOne: false;
                        referencedRelation: "users";
                        referencedColumns: ["id"];
                    },
                    {
                        foreignKeyName: "entity_proposals_reviewed_by_fkey";
                        columns: ["reviewed_by"];
                        isOneToOne: false;
                        referencedRelation: "users";
                        referencedColumns: ["id"];
                    },
                ];
            };
            likes: {
                Row: {
                    created_at: string | null;
                    entity_id: string;
                    id: string;
                    user_id: string;
                };
                ComputedFields: never;
                Insert: {
                    created_at?: string | null;
                    entity_id: string;
                    id?: string;
                    user_id: string;
                };
                Update: {
                    created_at?: string | null;
                    entity_id?: string;
                    id?: string;
                    user_id?: string;
                };
                Relationships: [
                    {
                        foreignKeyName: "likes_entity_id_fkey";
                        columns: ["entity_id"];
                        isOneToOne: false;
                        referencedRelation: "entities";
                        referencedColumns: ["id"];
                    },
                    {
                        foreignKeyName: "likes_user_id_fkey";
                        columns: ["user_id"];
                        isOneToOne: false;
                        referencedRelation: "users";
                        referencedColumns: ["id"];
                    },
                ];
            };
            reviews: {
                Row: {
                    comment: string | null;
                    created_at: string | null;
                    entity_id: string;
                    id: string;
                    rating: number | null;
                    user_id: string;
                };
                ComputedFields: never;
                Insert: {
                    comment?: string | null;
                    created_at?: string | null;
                    entity_id: string;
                    id?: string;
                    rating?: number | null;
                    user_id: string;
                };
                Update: {
                    comment?: string | null;
                    created_at?: string | null;
                    entity_id?: string;
                    id?: string;
                    rating?: number | null;
                    user_id?: string;
                };
                Relationships: [
                    {
                        foreignKeyName: "reviews_entity_id_fkey";
                        columns: ["entity_id"];
                        isOneToOne: false;
                        referencedRelation: "entities";
                        referencedColumns: ["id"];
                    },
                    {
                        foreignKeyName: "reviews_user_id_fkey";
                        columns: ["user_id"];
                        isOneToOne: false;
                        referencedRelation: "users";
                        referencedColumns: ["id"];
                    },
                ];
            };
            users: {
                Row: {
                    created_at: string | null;
                    email: string;
                    full_name: string | null;
                    id: string;
                    updated_at: string | null;
                };
                ComputedFields: never;
                Insert: {
                    created_at?: string | null;
                    email: string;
                    full_name?: string | null;
                    id?: string;
                    updated_at?: string | null;
                };
                Update: {
                    created_at?: string | null;
                    email?: string;
                    full_name?: string | null;
                    id?: string;
                    updated_at?: string | null;
                };
                Relationships: [];
            };
            venues: {
                Row: {
                    address_line_1: string | null;
                    address_line_2: string | null;
                    bandsintown_url: string | null;
                    city: string | null;
                    country: string | null;
                    country_code: string | null;
                    created_at: string;
                    description: string | null;
                    facebook_url: string | null;
                    id: string;
                    instagram_url: string | null;
                    name: string;
                    phone_number: string | null;
                    picture_large_url: string | null;
                    postal_code: string | null;
                    region: string | null;
                    songkick_url: string | null;
                    thumbnail_url: string | null;
                    updated_at: string;
                };
                ComputedFields: never;
                Insert: {
                    address_line_1?: string | null;
                    address_line_2?: string | null;
                    bandsintown_url?: string | null;
                    city?: string | null;
                    country?: string | null;
                    country_code?: string | null;
                    created_at?: string;
                    description?: string | null;
                    facebook_url?: string | null;
                    id?: string;
                    instagram_url?: string | null;
                    name: string;
                    phone_number?: string | null;
                    picture_large_url?: string | null;
                    postal_code?: string | null;
                    region?: string | null;
                    songkick_url?: string | null;
                    thumbnail_url?: string | null;
                    updated_at?: string;
                };
                Update: {
                    address_line_1?: string | null;
                    address_line_2?: string | null;
                    bandsintown_url?: string | null;
                    city?: string | null;
                    country?: string | null;
                    country_code?: string | null;
                    created_at?: string;
                    description?: string | null;
                    facebook_url?: string | null;
                    id?: string;
                    instagram_url?: string | null;
                    name?: string;
                    phone_number?: string | null;
                    picture_large_url?: string | null;
                    postal_code?: string | null;
                    region?: string | null;
                    songkick_url?: string | null;
                    thumbnail_url?: string | null;
                    updated_at?: string;
                };
                Relationships: [];
            };
        };
        Views: {
            [_ in never]: never;
        };
        Functions: {
            [_ in never]: never;
        };
        Enums: {
            [_ in never]: never;
        };
        CompositeTypes: {
            [_ in never]: never;
        };
    };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
    DefaultSchemaTableNameOrOptions extends
        | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
        | { schema: keyof DatabaseWithoutInternals },
    TableName extends (DefaultSchemaTableNameOrOptions extends {
        schema: keyof DatabaseWithoutInternals;
    }
        ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
              DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
        : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
}
    ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
          DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
          Row: infer R;
      }
        ? R
        : never
    : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
            DefaultSchema["Views"])
      ? (DefaultSchema["Tables"] &
            DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
            Row: infer R;
        }
          ? R
          : never
      : never;

export type TablesInsert<
    DefaultSchemaTableNameOrOptions extends
        keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
    TableName extends (DefaultSchemaTableNameOrOptions extends {
        schema: keyof DatabaseWithoutInternals;
    }
        ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
        : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
}
    ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
          Insert: infer I;
      }
        ? I
        : never
    : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
      ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
            Insert: infer I;
        }
          ? I
          : never
      : never;

export type TablesUpdate<
    DefaultSchemaTableNameOrOptions extends
        keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
    TableName extends (DefaultSchemaTableNameOrOptions extends {
        schema: keyof DatabaseWithoutInternals;
    }
        ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
        : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
}
    ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
          Update: infer U;
      }
        ? U
        : never
    : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
      ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
            Update: infer U;
        }
          ? U
          : never
      : never;

export type Enums<
    DefaultSchemaEnumNameOrOptions extends
        keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
    EnumName extends (DefaultSchemaEnumNameOrOptions extends {
        schema: keyof DatabaseWithoutInternals;
    }
        ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
        : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
}
    ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
    : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
      ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
      : never;

export type CompositeTypes<
    PublicCompositeTypeNameOrOptions extends
        keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
    CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
        schema: keyof DatabaseWithoutInternals;
    }
        ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
        : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
}
    ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
    : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
      ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
      : never;

export const Constants = {
    graphql_public: {
        Enums: {},
    },
    public: {
        Enums: {},
    },
} as const;
