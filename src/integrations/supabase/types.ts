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
      agent_permission_matrix: {
        Row: {
          agent_id: string
          brain_id: string | null
          created_at: string
          id: string
          is_enabled: boolean
          metadata: NonNullable<Json>
          permission_level: string
          requires_approval: boolean
          risk_level: string
          tool_key: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          brain_id?: string | null
          created_at?: string
          id?: string
          is_enabled?: boolean
          metadata?: NonNullable<Json>
          permission_level?: string
          requires_approval?: boolean
          risk_level?: string
          tool_key: string
          updated_at?: string
          user_id: string
        }
        Update: {
          agent_id?: string
          brain_id?: string | null
          created_at?: string
          id?: string
          is_enabled?: boolean
          metadata?: NonNullable<Json>
          permission_level?: string
          requires_approval?: boolean
          risk_level?: string
          tool_key?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agent_permission_matrix_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agent_registry"
            referencedColumns: ["id"]
          },
        ]
      }
      agent_registry: {
        Row: {
          agent_key: string
          allowed_sources: string[]
          allowed_tools: string[]
          brain_id: string | null
          can_call_external_apis: boolean
          can_create_actions: boolean
          can_execute_tools: boolean
          can_modify_external_data: boolean
          can_send_telegram: boolean
          can_trigger_n8n: boolean
          created_at: string
          description: string | null
          id: string
          max_risk_level: string
          metadata: NonNullable<Json>
          name: string
          operating_mode: string
          output_targets: string[]
          requires_approval: boolean
          role: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_key: string
          allowed_sources?: string[]
          allowed_tools?: string[]
          brain_id?: string | null
          can_call_external_apis?: boolean
          can_create_actions?: boolean
          can_execute_tools?: boolean
          can_modify_external_data?: boolean
          can_send_telegram?: boolean
          can_trigger_n8n?: boolean
          created_at?: string
          description?: string | null
          id?: string
          max_risk_level?: string
          metadata?: NonNullable<Json>
          name: string
          operating_mode?: string
          output_targets?: string[]
          requires_approval?: boolean
          role: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          agent_key?: string
          allowed_sources?: string[]
          allowed_tools?: string[]
          brain_id?: string | null
          can_call_external_apis?: boolean
          can_create_actions?: boolean
          can_execute_tools?: boolean
          can_modify_external_data?: boolean
          can_send_telegram?: boolean
          can_trigger_n8n?: boolean
          created_at?: string
          description?: string | null
          id?: string
          max_risk_level?: string
          metadata?: NonNullable<Json>
          name?: string
          operating_mode?: string
          output_targets?: string[]
          requires_approval?: boolean
          role?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      agent_run_logs: {
        Row: {
          agent_id: string
          ai_handoff_status: string | null
          ai_prompt_copied_at: string | null
          ai_prompt_text: string | null
          ai_provider: string | null
          ai_result_received_at: string | null
          ai_result_text: string | null
          brain_id: string | null
          code_handoff_id: string | null
          completed_at: string | null
          created_at: string
          id: string
          input_context: NonNullable<Json>
          metadata: NonNullable<Json>
          objective: string
          output_json: NonNullable<Json>
          output_summary: string | null
          requires_approval: boolean
          result_review_item_id: string | null
          risk_level: string
          run_mode: string
          run_status: string
          started_at: string | null
          suggested_action_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_id: string
          ai_handoff_status?: string | null
          ai_prompt_copied_at?: string | null
          ai_prompt_text?: string | null
          ai_provider?: string | null
          ai_result_received_at?: string | null
          ai_result_text?: string | null
          brain_id?: string | null
          code_handoff_id?: string | null
          completed_at?: string | null
          created_at?: string
          id?: string
          input_context?: NonNullable<Json>
          metadata?: NonNullable<Json>
          objective: string
          output_json?: NonNullable<Json>
          output_summary?: string | null
          requires_approval?: boolean
          result_review_item_id?: string | null
          risk_level?: string
          run_mode?: string
          run_status?: string
          started_at?: string | null
          suggested_action_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          agent_id?: string
          ai_handoff_status?: string | null
          ai_prompt_copied_at?: string | null
          ai_prompt_text?: string | null
          ai_provider?: string | null
          ai_result_received_at?: string | null
          ai_result_text?: string | null
          brain_id?: string | null
          code_handoff_id?: string | null
          completed_at?: string | null
          created_at?: string
          id?: string
          input_context?: NonNullable<Json>
          metadata?: NonNullable<Json>
          objective?: string
          output_json?: NonNullable<Json>
          output_summary?: string | null
          requires_approval?: boolean
          result_review_item_id?: string | null
          risk_level?: string
          run_mode?: string
          run_status?: string
          started_at?: string | null
          suggested_action_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      agent_tool_contracts: {
        Row: {
          agent_key: string
          capabilities: NonNullable<Json>
          confidence: number
          constraints: NonNullable<Json>
          contract_version: string
          created_at: string
          id: string
          note: string | null
          source: string
          tool_key: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_key: string
          capabilities?: NonNullable<Json>
          confidence?: number
          constraints?: NonNullable<Json>
          contract_version?: string
          created_at?: string
          id?: string
          note?: string | null
          source?: string
          tool_key: string
          updated_at?: string
          user_id: string
        }
        Update: {
          agent_key?: string
          capabilities?: NonNullable<Json>
          confidence?: number
          constraints?: NonNullable<Json>
          contract_version?: string
          created_at?: string
          id?: string
          note?: string | null
          source?: string
          tool_key?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      agents: {
        Row: {
          brain_id: string | null
          created_at: string
          description: string | null
          id: string
          instructions: string | null
          model: string | null
          name: string
          role: string | null
          status: string
          tools: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          instructions?: string | null
          model?: string | null
          name: string
          role?: string | null
          status?: string
          tools?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          brain_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          instructions?: string | null
          model?: string | null
          name?: string
          role?: string | null
          status?: string
          tools?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "agents_brain_id_fkey"
            columns: ["brain_id"]
            isOneToOne: false
            referencedRelation: "brains"
            referencedColumns: ["id"]
          },
        ]
      }
      app_logs: {
        Row: {
          action: string
          brain_id: string | null
          created_at: string
          entity_id: string | null
          entity_type: string | null
          id: string
          message: string
          metadata: NonNullable<Json>
          severity: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          brain_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          message: string
          metadata?: NonNullable<Json>
          severity?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          action?: string
          brain_id?: string | null
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          message?: string
          metadata?: NonNullable<Json>
          severity?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "app_logs_brain_id_fkey"
            columns: ["brain_id"]
            isOneToOne: false
            referencedRelation: "brains"
            referencedColumns: ["id"]
          },
        ]
      }
      architecture_audit_runs: {
        Row: {
          created_at: string
          dependencies_count: number
          id: string
          limits: NonNullable<Json>
          low_confidence_count: number
          phase: string
          routes_count: number
          services_count: number
          snapshot_id: string
          snapshot_path: string | null
          tables_count: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dependencies_count?: number
          id?: string
          limits?: NonNullable<Json>
          low_confidence_count?: number
          phase: string
          routes_count?: number
          services_count?: number
          snapshot_id: string
          snapshot_path?: string | null
          tables_count?: number
          user_id: string
        }
        Update: {
          created_at?: string
          dependencies_count?: number
          id?: string
          limits?: NonNullable<Json>
          low_confidence_count?: number
          phase?: string
          routes_count?: number
          services_count?: number
          snapshot_id?: string
          snapshot_path?: string | null
          tables_count?: number
          user_id?: string
        }
        Relationships: []
      }
      automation_actions: {
        Row: {
          action_type: string
          approved_at: string | null
          brain_id: string | null
          created_at: string
          description: string | null
          error_text: string | null
          executed_at: string | null
          id: string
          metadata: NonNullable<Json>
          parent_execution_log_id: string | null
          priority: string
          project_id: string | null
          prompt_execution_log_id: string | null
          rejected_at: string | null
          requires_confirmation: boolean
          result_text: string | null
          risk_level: string
          roadmap_item_id: string | null
          source: string
          status: string
          task_id: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          approved_at?: string | null
          brain_id?: string | null
          created_at?: string
          description?: string | null
          error_text?: string | null
          executed_at?: string | null
          id?: string
          metadata?: NonNullable<Json>
          parent_execution_log_id?: string | null
          priority?: string
          project_id?: string | null
          prompt_execution_log_id?: string | null
          rejected_at?: string | null
          requires_confirmation?: boolean
          result_text?: string | null
          risk_level?: string
          roadmap_item_id?: string | null
          source?: string
          status?: string
          task_id?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          action_type?: string
          approved_at?: string | null
          brain_id?: string | null
          created_at?: string
          description?: string | null
          error_text?: string | null
          executed_at?: string | null
          id?: string
          metadata?: NonNullable<Json>
          parent_execution_log_id?: string | null
          priority?: string
          project_id?: string | null
          prompt_execution_log_id?: string | null
          rejected_at?: string | null
          requires_confirmation?: boolean
          result_text?: string | null
          risk_level?: string
          roadmap_item_id?: string | null
          source?: string
          status?: string
          task_id?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      automation_connectors: {
        Row: {
          browser_profile: string | null
          config: NonNullable<Json>
          created_at: string
          id: string
          is_active: boolean
          name: string
          target_tool: string
          type: string
          updated_at: string
          user_id: string
          webhook_url: string | null
        }
        ComputedFields: never
        Insert: {
          browser_profile?: string | null
          config?: NonNullable<Json>
          created_at?: string
          id?: string
          is_active?: boolean
          name: string
          target_tool: string
          type: string
          updated_at?: string
          user_id?: string
          webhook_url?: string | null
        }
        Update: {
          browser_profile?: string | null
          config?: NonNullable<Json>
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string
          target_tool?: string
          type?: string
          updated_at?: string
          user_id?: string
          webhook_url?: string | null
        }
        Relationships: []
      }
      brain_edges: {
        Row: {
          brain_id: string
          created_at: string
          id: string
          kind: string
          source: string
          target: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id: string
          created_at?: string
          id?: string
          kind?: string
          source: string
          target: string
          user_id: string
        }
        Update: {
          brain_id?: string
          created_at?: string
          id?: string
          kind?: string
          source?: string
          target?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "brain_edges_brain_id_fkey"
            columns: ["brain_id"]
            isOneToOne: false
            referencedRelation: "brains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brain_edges_source_fkey"
            columns: ["source"]
            isOneToOne: false
            referencedRelation: "brain_nodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "brain_edges_target_fkey"
            columns: ["target"]
            isOneToOne: false
            referencedRelation: "brain_nodes"
            referencedColumns: ["id"]
          },
        ]
      }
      brain_graph_relation_candidates: {
        Row: {
          brain_id: string | null
          confidence: number
          created_at: string
          from_node_id: string | null
          id: string
          metadata: NonNullable<Json>
          note: string | null
          relation_type: string
          source: string
          status: string
          to_node_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          confidence: number
          created_at?: string
          from_node_id?: string | null
          id?: string
          metadata?: NonNullable<Json>
          note?: string | null
          relation_type: string
          source: string
          status?: string
          to_node_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          brain_id?: string | null
          confidence?: number
          created_at?: string
          from_node_id?: string | null
          id?: string
          metadata?: NonNullable<Json>
          note?: string | null
          relation_type?: string
          source?: string
          status?: string
          to_node_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      brain_nodes: {
        Row: {
          brain_id: string
          created_at: string
          id: string
          label: string
          origin: string
          summary: string | null
          tags: string[]
          type: string
          updated_at: string
          user_id: string
          x: number
          y: number
        }
        ComputedFields: never
        Insert: {
          brain_id: string
          created_at?: string
          id?: string
          label: string
          origin?: string
          summary?: string | null
          tags?: string[]
          type?: string
          updated_at?: string
          user_id: string
          x?: number
          y?: number
        }
        Update: {
          brain_id?: string
          created_at?: string
          id?: string
          label?: string
          origin?: string
          summary?: string | null
          tags?: string[]
          type?: string
          updated_at?: string
          user_id?: string
          x?: number
          y?: number
        }
        Relationships: [
          {
            foreignKeyName: "brain_nodes_brain_id_fkey"
            columns: ["brain_id"]
            isOneToOne: false
            referencedRelation: "brains"
            referencedColumns: ["id"]
          },
        ]
      }
      brains: {
        Row: {
          color: string
          created_at: string
          description: string | null
          id: string
          kind: string
          name: string
          origin: string
          updated_at: string
          user_id: string
          visibility: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          description?: string | null
          id?: string
          kind?: string
          name: string
          origin?: string
          updated_at?: string
          user_id: string
          visibility?: string
        }
        Update: {
          color?: string
          created_at?: string
          description?: string | null
          id?: string
          kind?: string
          name?: string
          origin?: string
          updated_at?: string
          user_id?: string
          visibility?: string
        }
        Relationships: []
      }
      build_engine_handoffs: {
        Row: {
          brain_id: string | null
          created_at: string
          description: string | null
          engine_key: string
          generated_prompt: string
          handoff_status: string
          id: string
          metadata: NonNullable<Json>
          project_id: string | null
          risk_level: string | null
          task_type: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          created_at?: string
          description?: string | null
          engine_key: string
          generated_prompt: string
          handoff_status?: string
          id?: string
          metadata?: NonNullable<Json>
          project_id?: string | null
          risk_level?: string | null
          task_type: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          brain_id?: string | null
          created_at?: string
          description?: string | null
          engine_key?: string
          generated_prompt?: string
          handoff_status?: string
          id?: string
          metadata?: NonNullable<Json>
          project_id?: string | null
          risk_level?: string | null
          task_type?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      build_engine_registry: {
        Row: {
          best_for: string[]
          brain_id: string | null
          connection_mode: string
          created_at: string
          engine_key: string
          engine_name: string
          engine_type: string
          id: string
          limitations: string[]
          metadata: NonNullable<Json>
          risk_level: string | null
          status: string
          tool_url: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          best_for?: string[]
          brain_id?: string | null
          connection_mode?: string
          created_at?: string
          engine_key: string
          engine_name: string
          engine_type: string
          id?: string
          limitations?: string[]
          metadata?: NonNullable<Json>
          risk_level?: string | null
          status?: string
          tool_url?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          best_for?: string[]
          brain_id?: string | null
          connection_mode?: string
          created_at?: string
          engine_key?: string
          engine_name?: string
          engine_type?: string
          id?: string
          limitations?: string[]
          metadata?: NonNullable<Json>
          risk_level?: string | null
          status?: string
          tool_url?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      calendar_connection_settings: {
        Row: {
          brain_id: string | null
          connection_status: string
          created_at: string
          id: string
          label: string
          last_sync_at: string | null
          metadata: NonNullable<Json>
          provider: string
          scopes: string[]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          connection_status?: string
          created_at?: string
          id?: string
          label: string
          last_sync_at?: string | null
          metadata?: NonNullable<Json>
          provider?: string
          scopes?: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          brain_id?: string | null
          connection_status?: string
          created_at?: string
          id?: string
          label?: string
          last_sync_at?: string | null
          metadata?: NonNullable<Json>
          provider?: string
          scopes?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      calendar_event_map: {
        Row: {
          attendees_count: number | null
          brain_id: string | null
          calendar_name: string | null
          connection_id: string | null
          created_at: string
          description: string | null
          end_at: string | null
          event_type: string | null
          google_calendar_id: string | null
          google_event_id: string | null
          hangout_link: string | null
          html_link: string | null
          id: string
          location: string | null
          metadata: NonNullable<Json>
          start_at: string | null
          status: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attendees_count?: number | null
          brain_id?: string | null
          calendar_name?: string | null
          connection_id?: string | null
          created_at?: string
          description?: string | null
          end_at?: string | null
          event_type?: string | null
          google_calendar_id?: string | null
          google_event_id?: string | null
          hangout_link?: string | null
          html_link?: string | null
          id?: string
          location?: string | null
          metadata?: NonNullable<Json>
          start_at?: string | null
          status?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          attendees_count?: number | null
          brain_id?: string | null
          calendar_name?: string | null
          connection_id?: string | null
          created_at?: string
          description?: string | null
          end_at?: string | null
          event_type?: string | null
          google_calendar_id?: string | null
          google_event_id?: string | null
          hangout_link?: string | null
          html_link?: string | null
          id?: string
          location?: string | null
          metadata?: NonNullable<Json>
          start_at?: string | null
          status?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "calendar_event_map_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "calendar_connection_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      clipboard_execution_logs: {
        Row: {
          action: string
          clipboard_item_id: string | null
          created_at: string
          id: string
          metadata: NonNullable<Json>
          new_status: string | null
          notes: string | null
          previous_status: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          clipboard_item_id?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          new_status?: string | null
          notes?: string | null
          previous_status?: string | null
          user_id?: string
        }
        Update: {
          action?: string
          clipboard_item_id?: string | null
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          new_status?: string | null
          notes?: string | null
          previous_status?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "clipboard_execution_logs_clipboard_item_id_fkey"
            columns: ["clipboard_item_id"]
            isOneToOne: false
            referencedRelation: "clipboard_items"
            referencedColumns: ["id"]
          },
        ]
      }
      clipboard_items: {
        Row: {
          approval_notes: string | null
          approval_status: string
          approved_at: string | null
          automation_attempts: number
          automation_completed_at: string | null
          automation_connector_id: string | null
          automation_last_error: string | null
          automation_last_run_at: string | null
          automation_payload: NonNullable<Json>
          automation_status: string
          automation_target: string
          blocked_reason: string | null
          brain_id: string | null
          content: string
          content_type: string
          copied_count: number
          created_at: string
          execution_instructions: string | null
          expected_output: string | null
          human_review_required: boolean
          id: string
          last_copied_at: string | null
          metadata: NonNullable<Json>
          next_action: string
          next_step_generated: boolean
          notes: string
          output_result: string
          project_id: string | null
          project_tool_link_id: string | null
          requires_approval: boolean | null
          risk_level: string | null
          source_tool: string
          source_url: string
          status: string
          success_criteria: string | null
          tags: string[]
          target_tool: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approval_notes?: string | null
          approval_status?: string
          approved_at?: string | null
          automation_attempts?: number
          automation_completed_at?: string | null
          automation_connector_id?: string | null
          automation_last_error?: string | null
          automation_last_run_at?: string | null
          automation_payload?: NonNullable<Json>
          automation_status?: string
          automation_target?: string
          blocked_reason?: string | null
          brain_id?: string | null
          content?: string
          content_type?: string
          copied_count?: number
          created_at?: string
          execution_instructions?: string | null
          expected_output?: string | null
          human_review_required?: boolean
          id?: string
          last_copied_at?: string | null
          metadata?: NonNullable<Json>
          next_action?: string
          next_step_generated?: boolean
          notes?: string
          output_result?: string
          project_id?: string | null
          project_tool_link_id?: string | null
          requires_approval?: boolean | null
          risk_level?: string | null
          source_tool?: string
          source_url?: string
          status?: string
          success_criteria?: string | null
          tags?: string[]
          target_tool?: string
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          approval_notes?: string | null
          approval_status?: string
          approved_at?: string | null
          automation_attempts?: number
          automation_completed_at?: string | null
          automation_connector_id?: string | null
          automation_last_error?: string | null
          automation_last_run_at?: string | null
          automation_payload?: NonNullable<Json>
          automation_status?: string
          automation_target?: string
          blocked_reason?: string | null
          brain_id?: string | null
          content?: string
          content_type?: string
          copied_count?: number
          created_at?: string
          execution_instructions?: string | null
          expected_output?: string | null
          human_review_required?: boolean
          id?: string
          last_copied_at?: string | null
          metadata?: NonNullable<Json>
          next_action?: string
          next_step_generated?: boolean
          notes?: string
          output_result?: string
          project_id?: string | null
          project_tool_link_id?: string | null
          requires_approval?: boolean | null
          risk_level?: string | null
          source_tool?: string
          source_url?: string
          status?: string
          success_criteria?: string | null
          tags?: string[]
          target_tool?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "clipboard_items_automation_connector_id_fkey"
            columns: ["automation_connector_id"]
            isOneToOne: false
            referencedRelation: "automation_connectors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clipboard_items_brain_id_fkey"
            columns: ["brain_id"]
            isOneToOne: false
            referencedRelation: "brains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clipboard_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "project_links"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clipboard_items_project_tool_link_id_fkey"
            columns: ["project_tool_link_id"]
            isOneToOne: false
            referencedRelation: "project_tool_links"
            referencedColumns: ["id"]
          },
        ]
      }
      code_agent_job_events: {
        Row: {
          created_at: string
          event_data: NonNullable<Json>
          event_type: string
          id: string
          job_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_data?: NonNullable<Json>
          event_type: string
          id?: string
          job_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          event_data?: NonNullable<Json>
          event_type?: string
          id?: string
          job_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "code_agent_job_events_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "code_agent_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      code_agent_jobs: {
        Row: {
          action_id: string | null
          allowed_commands: string[] | null
          approval_status: string
          brain_id: string | null
          branch_name: string | null
          command_text: string
          created_at: string
          execution_mode: string
          execution_plan: NonNullable<Json>
          external_pr_url: string | null
          external_run_id: string | null
          external_task_url: string | null
          forbidden_paths: string[] | null
          id: string
          job_type: string
          master_snapshot_draft_id: string | null
          metadata: NonNullable<Json>
          next_action_id: string | null
          project_id: string | null
          prompt_text: string | null
          recommended_engine: string
          repo_scope: NonNullable<Json>
          repository_id: string | null
          requires_approval: boolean
          result_metadata: NonNullable<Json>
          result_review_item_id: string | null
          result_text: string | null
          risk_level: string
          runner_status: string | null
          selected_engine: string | null
          sent_manually_at: string | null
          source: string
          status: string
          telegram_approval_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_id?: string | null
          allowed_commands?: string[] | null
          approval_status?: string
          brain_id?: string | null
          branch_name?: string | null
          command_text: string
          created_at?: string
          execution_mode?: string
          execution_plan?: NonNullable<Json>
          external_pr_url?: string | null
          external_run_id?: string | null
          external_task_url?: string | null
          forbidden_paths?: string[] | null
          id?: string
          job_type: string
          master_snapshot_draft_id?: string | null
          metadata?: NonNullable<Json>
          next_action_id?: string | null
          project_id?: string | null
          prompt_text?: string | null
          recommended_engine: string
          repo_scope?: NonNullable<Json>
          repository_id?: string | null
          requires_approval?: boolean
          result_metadata?: NonNullable<Json>
          result_review_item_id?: string | null
          result_text?: string | null
          risk_level?: string
          runner_status?: string | null
          selected_engine?: string | null
          sent_manually_at?: string | null
          source?: string
          status?: string
          telegram_approval_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          action_id?: string | null
          allowed_commands?: string[] | null
          approval_status?: string
          brain_id?: string | null
          branch_name?: string | null
          command_text?: string
          created_at?: string
          execution_mode?: string
          execution_plan?: NonNullable<Json>
          external_pr_url?: string | null
          external_run_id?: string | null
          external_task_url?: string | null
          forbidden_paths?: string[] | null
          id?: string
          job_type?: string
          master_snapshot_draft_id?: string | null
          metadata?: NonNullable<Json>
          next_action_id?: string | null
          project_id?: string | null
          prompt_text?: string | null
          recommended_engine?: string
          repo_scope?: NonNullable<Json>
          repository_id?: string | null
          requires_approval?: boolean
          result_metadata?: NonNullable<Json>
          result_review_item_id?: string | null
          result_text?: string | null
          risk_level?: string
          runner_status?: string | null
          selected_engine?: string | null
          sent_manually_at?: string | null
          source?: string
          status?: string
          telegram_approval_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      code_engine_handoffs: {
        Row: {
          action_id: string | null
          brain_id: string | null
          copied_at: string | null
          created_at: string
          engine: string
          handoff_status: string
          id: string
          metadata: NonNullable<Json>
          next_action_id: string | null
          project_id: string | null
          prompt_context: NonNullable<Json>
          prompt_text: string
          repository_id: string | null
          result_metadata: NonNullable<Json>
          result_received_at: string | null
          result_review_item_id: string | null
          result_text: string | null
          reviewed_at: string | null
          sent_manually_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_id?: string | null
          brain_id?: string | null
          copied_at?: string | null
          created_at?: string
          engine: string
          handoff_status?: string
          id?: string
          metadata?: NonNullable<Json>
          next_action_id?: string | null
          project_id?: string | null
          prompt_context?: NonNullable<Json>
          prompt_text: string
          repository_id?: string | null
          result_metadata?: NonNullable<Json>
          result_received_at?: string | null
          result_review_item_id?: string | null
          result_text?: string | null
          reviewed_at?: string | null
          sent_manually_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          action_id?: string | null
          brain_id?: string | null
          copied_at?: string | null
          created_at?: string
          engine?: string
          handoff_status?: string
          id?: string
          metadata?: NonNullable<Json>
          next_action_id?: string | null
          project_id?: string | null
          prompt_context?: NonNullable<Json>
          prompt_text?: string
          repository_id?: string | null
          result_metadata?: NonNullable<Json>
          result_received_at?: string | null
          result_review_item_id?: string | null
          result_text?: string | null
          reviewed_at?: string | null
          sent_manually_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      code_file_map: {
        Row: {
          area: string | null
          brain_id: string | null
          created_at: string
          file_path: string
          file_type: string | null
          id: string
          importance: string | null
          metadata: NonNullable<Json>
          project_id: string | null
          repository_id: string | null
          status: string
          summary: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          area?: string | null
          brain_id?: string | null
          created_at?: string
          file_path: string
          file_type?: string | null
          id?: string
          importance?: string | null
          metadata?: NonNullable<Json>
          project_id?: string | null
          repository_id?: string | null
          status?: string
          summary?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          area?: string | null
          brain_id?: string | null
          created_at?: string
          file_path?: string
          file_type?: string | null
          id?: string
          importance?: string | null
          metadata?: NonNullable<Json>
          project_id?: string | null
          repository_id?: string | null
          status?: string
          summary?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "code_file_map_repository_id_fkey"
            columns: ["repository_id"]
            isOneToOne: false
            referencedRelation: "github_repository_registry"
            referencedColumns: ["id"]
          },
        ]
      }
      company_os_blueprints: {
        Row: {
          blueprint_json: NonNullable<Json>
          blueprint_status: string
          brain_id: string
          company_os_profile_id: string
          created_at: string
          executive_summary: string | null
          id: string
          markdown_content: string | null
          metadata: NonNullable<Json>
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          blueprint_json?: NonNullable<Json>
          blueprint_status?: string
          brain_id: string
          company_os_profile_id: string
          created_at?: string
          executive_summary?: string | null
          id?: string
          markdown_content?: string | null
          metadata?: NonNullable<Json>
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          blueprint_json?: NonNullable<Json>
          blueprint_status?: string
          brain_id?: string
          company_os_profile_id?: string
          created_at?: string
          executive_summary?: string | null
          id?: string
          markdown_content?: string | null
          metadata?: NonNullable<Json>
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      company_os_profiles: {
        Row: {
          active_departments: string[]
          brain_id: string
          company_name: string
          company_size: string | null
          created_at: string
          id: string
          industry: string | null
          main_goal: string | null
          metadata: NonNullable<Json>
          operating_model: string | null
          pain_points: string[]
          preferred_modules: string[]
          preset: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active_departments?: string[]
          brain_id: string
          company_name: string
          company_size?: string | null
          created_at?: string
          id?: string
          industry?: string | null
          main_goal?: string | null
          metadata?: NonNullable<Json>
          operating_model?: string | null
          pain_points?: string[]
          preferred_modules?: string[]
          preset?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          active_departments?: string[]
          brain_id?: string
          company_name?: string
          company_size?: string | null
          created_at?: string
          id?: string
          industry?: string | null
          main_goal?: string | null
          metadata?: NonNullable<Json>
          operating_model?: string | null
          pain_points?: string[]
          preferred_modules?: string[]
          preset?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      connector_registry: {
        Row: {
          connector_key: string
          connector_name: string
          connector_type: string
          created_at: string
          id: string
          last_error: string | null
          last_sync_at: string | null
          metadata: NonNullable<Json>
          permission_level: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          connector_key: string
          connector_name: string
          connector_type: string
          created_at?: string
          id?: string
          last_error?: string | null
          last_sync_at?: string | null
          metadata?: NonNullable<Json>
          permission_level?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          connector_key?: string
          connector_name?: string
          connector_type?: string
          created_at?: string
          id?: string
          last_error?: string | null
          last_sync_at?: string | null
          metadata?: NonNullable<Json>
          permission_level?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      connectors: {
        Row: {
          config: NonNullable<Json>
          created_at: string
          description: string | null
          id: string
          is_enabled: boolean
          last_sync_at: string | null
          name: string
          status: string
          type: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          config?: NonNullable<Json>
          created_at?: string
          description?: string | null
          id?: string
          is_enabled?: boolean
          last_sync_at?: string | null
          name: string
          status?: string
          type: string
          updated_at?: string
          user_id: string
        }
        Update: {
          config?: NonNullable<Json>
          created_at?: string
          description?: string | null
          id?: string
          is_enabled?: boolean
          last_sync_at?: string | null
          name?: string
          status?: string
          type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      content_project_links: {
        Row: {
          content_id: string
          content_type: string
          created_at: string
          id: string
          notes: string | null
          relationship_type: string
          source_project_id: string | null
          target_project_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content_id: string
          content_type: string
          created_at?: string
          id?: string
          notes?: string | null
          relationship_type?: string
          source_project_id?: string | null
          target_project_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content_id?: string
          content_type?: string
          created_at?: string
          id?: string
          notes?: string | null
          relationship_type?: string
          source_project_id?: string | null
          target_project_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_project_links_source_project_id_fkey"
            columns: ["source_project_id"]
            isOneToOne: false
            referencedRelation: "brains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_project_links_target_project_id_fkey"
            columns: ["target_project_id"]
            isOneToOne: false
            referencedRelation: "brains"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_operating_briefs: {
        Row: {
          agent_summary: NonNullable<Json>
          automation_summary: NonNullable<Json>
          brain_id: string | null
          brief_date: string
          calendar_summary: NonNullable<Json>
          created_action_ids: string[]
          created_at: string
          drive_summary: NonNullable<Json>
          email_summary: NonNullable<Json>
          executive_summary: string
          generated_at: string
          id: string
          implemented_today: NonNullable<Json>
          metadata: NonNullable<Json>
          next_actions: NonNullable<Json>
          open_actions_summary: NonNullable<Json>
          project_status_summary: string | null
          source_counts: NonNullable<Json>
          status: string
          title: string
          today_activity_summary: string | null
          updated_at: string
          user_id: string
          voice_summary_text: string | null
          warnings_summary: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          agent_summary?: NonNullable<Json>
          automation_summary?: NonNullable<Json>
          brain_id?: string | null
          brief_date?: string
          calendar_summary?: NonNullable<Json>
          created_action_ids?: string[]
          created_at?: string
          drive_summary?: NonNullable<Json>
          email_summary?: NonNullable<Json>
          executive_summary: string
          generated_at?: string
          id?: string
          implemented_today?: NonNullable<Json>
          metadata?: NonNullable<Json>
          next_actions?: NonNullable<Json>
          open_actions_summary?: NonNullable<Json>
          project_status_summary?: string | null
          source_counts?: NonNullable<Json>
          status?: string
          title: string
          today_activity_summary?: string | null
          updated_at?: string
          user_id: string
          voice_summary_text?: string | null
          warnings_summary?: NonNullable<Json>
        }
        Update: {
          agent_summary?: NonNullable<Json>
          automation_summary?: NonNullable<Json>
          brain_id?: string | null
          brief_date?: string
          calendar_summary?: NonNullable<Json>
          created_action_ids?: string[]
          created_at?: string
          drive_summary?: NonNullable<Json>
          email_summary?: NonNullable<Json>
          executive_summary?: string
          generated_at?: string
          id?: string
          implemented_today?: NonNullable<Json>
          metadata?: NonNullable<Json>
          next_actions?: NonNullable<Json>
          open_actions_summary?: NonNullable<Json>
          project_status_summary?: string | null
          source_counts?: NonNullable<Json>
          status?: string
          title?: string
          today_activity_summary?: string | null
          updated_at?: string
          user_id?: string
          voice_summary_text?: string | null
          warnings_summary?: NonNullable<Json>
        }
        Relationships: []
      }
      drive_connection_settings: {
        Row: {
          brain_id: string | null
          connection_status: string
          created_at: string
          id: string
          label: string
          last_sync_at: string | null
          metadata: NonNullable<Json>
          provider: string
          root_folder_id: string | null
          root_folder_name: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          connection_status?: string
          created_at?: string
          id?: string
          label: string
          last_sync_at?: string | null
          metadata?: NonNullable<Json>
          provider?: string
          root_folder_id?: string | null
          root_folder_name?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          brain_id?: string | null
          connection_status?: string
          created_at?: string
          id?: string
          label?: string
          last_sync_at?: string | null
          metadata?: NonNullable<Json>
          provider?: string
          root_folder_id?: string | null
          root_folder_name?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      drive_file_map: {
        Row: {
          brain_id: string | null
          category: string | null
          connection_id: string | null
          created_at: string
          google_file_id: string | null
          icon_url: string | null
          id: string
          metadata: NonNullable<Json>
          mime_type: string | null
          modified_time: string | null
          name: string
          parent_google_file_id: string | null
          path: string | null
          size_bytes: number | null
          status: string
          updated_at: string
          user_id: string
          web_url: string | null
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          category?: string | null
          connection_id?: string | null
          created_at?: string
          google_file_id?: string | null
          icon_url?: string | null
          id?: string
          metadata?: NonNullable<Json>
          mime_type?: string | null
          modified_time?: string | null
          name: string
          parent_google_file_id?: string | null
          path?: string | null
          size_bytes?: number | null
          status?: string
          updated_at?: string
          user_id: string
          web_url?: string | null
        }
        Update: {
          brain_id?: string | null
          category?: string | null
          connection_id?: string | null
          created_at?: string
          google_file_id?: string | null
          icon_url?: string | null
          id?: string
          metadata?: NonNullable<Json>
          mime_type?: string | null
          modified_time?: string | null
          name?: string
          parent_google_file_id?: string | null
          path?: string | null
          size_bytes?: number | null
          status?: string
          updated_at?: string
          user_id?: string
          web_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "drive_file_map_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "drive_connection_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      execute_idempotency: {
        Row: {
          action_type: string
          created_at: string
          idempotency_key: string
          owner_id: string
          receipt_id: string | null
        }
        ComputedFields: never
        Insert: {
          action_type: string
          created_at?: string
          idempotency_key: string
          owner_id: string
          receipt_id?: string | null
        }
        Update: {
          action_type?: string
          created_at?: string
          idempotency_key?: string
          owner_id?: string
          receipt_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "execute_idempotency_receipt_id_fkey"
            columns: ["receipt_id"]
            isOneToOne: false
            referencedRelation: "execute_receipts"
            referencedColumns: ["receipt_id"]
          },
        ]
      }
      execute_receipts: {
        Row: {
          action_id: string | null
          action_type: string
          approved_by: string | null
          audit_record: NonNullable<Json>
          completed_at: string | null
          executed_by: string
          external_reference: string | null
          idempotency_key: string | null
          owner_id: string
          receipt_id: string
          related_receipt_id: string | null
          requested_by: string
          result: string
          risk_level: string
          rollback_available: boolean
          safe_error_message: string | null
          started_at: string
        }
        ComputedFields: never
        Insert: {
          action_id?: string | null
          action_type: string
          approved_by?: string | null
          audit_record?: NonNullable<Json>
          completed_at?: string | null
          executed_by: string
          external_reference?: string | null
          idempotency_key?: string | null
          owner_id: string
          receipt_id?: string
          related_receipt_id?: string | null
          requested_by: string
          result: string
          risk_level: string
          rollback_available?: boolean
          safe_error_message?: string | null
          started_at?: string
        }
        Update: {
          action_id?: string | null
          action_type?: string
          approved_by?: string | null
          audit_record?: NonNullable<Json>
          completed_at?: string | null
          executed_by?: string
          external_reference?: string | null
          idempotency_key?: string | null
          owner_id?: string
          receipt_id?: string
          related_receipt_id?: string | null
          requested_by?: string
          result?: string
          risk_level?: string
          rollback_available?: boolean
          safe_error_message?: string | null
          started_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "execute_receipts_related_receipt_id_fkey"
            columns: ["related_receipt_id"]
            isOneToOne: false
            referencedRelation: "execute_receipts"
            referencedColumns: ["receipt_id"]
          },
        ]
      }
      github_repository_registry: {
        Row: {
          archived_at: string | null
          archived_reason: string | null
          brain_id: string | null
          connected_status: string
          created_at: string
          default_branch: string | null
          id: string
          last_sync_at: string | null
          metadata: NonNullable<Json>
          normalized_repository_url: string | null
          project_id: string | null
          provider: string
          repository_name: string | null
          repository_owner: string | null
          repository_url: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          archived_reason?: string | null
          brain_id?: string | null
          connected_status?: string
          created_at?: string
          default_branch?: string | null
          id?: string
          last_sync_at?: string | null
          metadata?: NonNullable<Json>
          normalized_repository_url?: string | null
          project_id?: string | null
          provider?: string
          repository_name?: string | null
          repository_owner?: string | null
          repository_url: string
          updated_at?: string
          user_id: string
        }
        Update: {
          archived_at?: string | null
          archived_reason?: string | null
          brain_id?: string | null
          connected_status?: string
          created_at?: string
          default_branch?: string | null
          id?: string
          last_sync_at?: string | null
          metadata?: NonNullable<Json>
          normalized_repository_url?: string | null
          project_id?: string | null
          provider?: string
          repository_name?: string | null
          repository_owner?: string | null
          repository_url?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      gmail_connection_settings: {
        Row: {
          brain_id: string | null
          connected_at: string | null
          created_at: string
          disconnected_at: string | null
          google_email: string | null
          google_user_id: string | null
          id: string
          last_sync_at: string | null
          last_sync_completed_at: string | null
          last_sync_error: string | null
          last_sync_error_at: string | null
          last_sync_error_code: string | null
          last_sync_started_at: string | null
          last_sync_status: string | null
          message_count: number
          metadata: NonNullable<Json>
          refresh_token: string | null
          scopes: string[]
          status: string
          sync_lock_until: string | null
          sync_status: string | null
          token_expires_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          connected_at?: string | null
          created_at?: string
          disconnected_at?: string | null
          google_email?: string | null
          google_user_id?: string | null
          id?: string
          last_sync_at?: string | null
          last_sync_completed_at?: string | null
          last_sync_error?: string | null
          last_sync_error_at?: string | null
          last_sync_error_code?: string | null
          last_sync_started_at?: string | null
          last_sync_status?: string | null
          message_count?: number
          metadata?: NonNullable<Json>
          refresh_token?: string | null
          scopes?: string[]
          status?: string
          sync_lock_until?: string | null
          sync_status?: string | null
          token_expires_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          brain_id?: string | null
          connected_at?: string | null
          created_at?: string
          disconnected_at?: string | null
          google_email?: string | null
          google_user_id?: string | null
          id?: string
          last_sync_at?: string | null
          last_sync_completed_at?: string | null
          last_sync_error?: string | null
          last_sync_error_at?: string | null
          last_sync_error_code?: string | null
          last_sync_started_at?: string | null
          last_sync_status?: string | null
          message_count?: number
          metadata?: NonNullable<Json>
          refresh_token?: string | null
          scopes?: string[]
          status?: string
          sync_lock_until?: string | null
          sync_status?: string | null
          token_expires_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      gmail_console_drafts: {
        Row: {
          bcc_emails: string[]
          body: string | null
          brain_id: string | null
          cc_emails: string[]
          created_at: string
          forward_of_gmail_message_id: string | null
          generated_by_ai: boolean
          id: string
          in_reply_to_gmail_message_id: string | null
          in_reply_to_gmail_thread_id: string | null
          metadata: NonNullable<Json>
          status: string
          subject: string | null
          to_emails: string[]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          bcc_emails?: string[]
          body?: string | null
          brain_id?: string | null
          cc_emails?: string[]
          created_at?: string
          forward_of_gmail_message_id?: string | null
          generated_by_ai?: boolean
          id?: string
          in_reply_to_gmail_message_id?: string | null
          in_reply_to_gmail_thread_id?: string | null
          metadata?: NonNullable<Json>
          status?: string
          subject?: string | null
          to_emails?: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          bcc_emails?: string[]
          body?: string | null
          brain_id?: string | null
          cc_emails?: string[]
          created_at?: string
          forward_of_gmail_message_id?: string | null
          generated_by_ai?: boolean
          id?: string
          in_reply_to_gmail_message_id?: string | null
          in_reply_to_gmail_thread_id?: string | null
          metadata?: NonNullable<Json>
          status?: string
          subject?: string | null
          to_emails?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      gmail_message_map: {
        Row: {
          body_preview: string | null
          brain_id: string | null
          cc_emails: string[]
          connection_id: string | null
          created_at: string
          detected_category: string | null
          detected_priority: string | null
          from_email: string | null
          from_name: string | null
          gmail_message_id: string
          gmail_thread_id: string | null
          has_attachments: boolean
          id: string
          importance_level: string | null
          importance_reason: string | null
          importance_score: number
          inbox: boolean
          internal_date: string | null
          is_important: boolean
          is_trashed: boolean
          is_unread: boolean
          label_ids: string[]
          linked_action_id: string | null
          metadata: NonNullable<Json>
          project_guess: string | null
          snippet: string | null
          source_query: string | null
          subject: string | null
          suggested_action_type: string | null
          summary_generated_at: string | null
          summary_short: string | null
          to_emails: string[]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body_preview?: string | null
          brain_id?: string | null
          cc_emails?: string[]
          connection_id?: string | null
          created_at?: string
          detected_category?: string | null
          detected_priority?: string | null
          from_email?: string | null
          from_name?: string | null
          gmail_message_id: string
          gmail_thread_id?: string | null
          has_attachments?: boolean
          id?: string
          importance_level?: string | null
          importance_reason?: string | null
          importance_score?: number
          inbox?: boolean
          internal_date?: string | null
          is_important?: boolean
          is_trashed?: boolean
          is_unread?: boolean
          label_ids?: string[]
          linked_action_id?: string | null
          metadata?: NonNullable<Json>
          project_guess?: string | null
          snippet?: string | null
          source_query?: string | null
          subject?: string | null
          suggested_action_type?: string | null
          summary_generated_at?: string | null
          summary_short?: string | null
          to_emails?: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          body_preview?: string | null
          brain_id?: string | null
          cc_emails?: string[]
          connection_id?: string | null
          created_at?: string
          detected_category?: string | null
          detected_priority?: string | null
          from_email?: string | null
          from_name?: string | null
          gmail_message_id?: string
          gmail_thread_id?: string | null
          has_attachments?: boolean
          id?: string
          importance_level?: string | null
          importance_reason?: string | null
          importance_score?: number
          inbox?: boolean
          internal_date?: string | null
          is_important?: boolean
          is_trashed?: boolean
          is_unread?: boolean
          label_ids?: string[]
          linked_action_id?: string | null
          metadata?: NonNullable<Json>
          project_guess?: string | null
          snippet?: string | null
          source_query?: string | null
          subject?: string | null
          suggested_action_type?: string | null
          summary_generated_at?: string | null
          summary_short?: string | null
          to_emails?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gmail_message_map_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "gmail_connection_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      gmail_oauth_states: {
        Row: {
          brain_id: string | null
          connection_id: string | null
          consumed_at: string | null
          created_at: string
          expires_at: string
          id: string
          metadata: NonNullable<Json>
          redirect_path: string | null
          state_token: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          connection_id?: string | null
          consumed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          metadata?: NonNullable<Json>
          redirect_path?: string | null
          state_token: string
          user_id: string
        }
        Update: {
          brain_id?: string | null
          connection_id?: string | null
          consumed_at?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          metadata?: NonNullable<Json>
          redirect_path?: string | null
          state_token?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gmail_oauth_states_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "gmail_connection_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      google_calendar_oauth_states: {
        Row: {
          brain_id: string | null
          connection_id: string | null
          created_at: string
          expires_at: string
          id: string
          redirect_to: string | null
          scopes: string[]
          state_token: string
          used_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          connection_id?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          redirect_to?: string | null
          scopes?: string[]
          state_token: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          brain_id?: string | null
          connection_id?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          redirect_to?: string | null
          scopes?: string[]
          state_token?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "google_calendar_oauth_states_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "calendar_connection_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      google_drive_oauth_states: {
        Row: {
          brain_id: string | null
          connection_id: string | null
          created_at: string
          expires_at: string
          id: string
          redirect_to: string | null
          scopes: string[]
          state_token: string
          used_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          connection_id?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          redirect_to?: string | null
          scopes?: string[]
          state_token: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          brain_id?: string | null
          connection_id?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          redirect_to?: string | null
          scopes?: string[]
          state_token?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "google_drive_oauth_states_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "drive_connection_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      governance_action_levels: {
        Row: {
          approval_channels: NonNullable<Json>
          confidence: number
          created_at: string
          description: string | null
          id: string
          label: string
          level_key: string
          note: string | null
          requires_approval: boolean
          risk_score: number
          source: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approval_channels?: NonNullable<Json>
          confidence?: number
          created_at?: string
          description?: string | null
          id?: string
          label: string
          level_key: string
          note?: string | null
          requires_approval?: boolean
          risk_score?: number
          source?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          approval_channels?: NonNullable<Json>
          confidence?: number
          created_at?: string
          description?: string | null
          id?: string
          label?: string
          level_key?: string
          note?: string | null
          requires_approval?: boolean
          risk_score?: number
          source?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      import_jobs: {
        Row: {
          brain_id: string
          created_at: string
          error_message: string | null
          id: string
          metadata: NonNullable<Json>
          processed_items: number
          source_type: string
          status: string
          total_items: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id: string
          created_at?: string
          error_message?: string | null
          id?: string
          metadata?: NonNullable<Json>
          processed_items?: number
          source_type: string
          status?: string
          total_items?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          brain_id?: string
          created_at?: string
          error_message?: string | null
          id?: string
          metadata?: NonNullable<Json>
          processed_items?: number
          source_type?: string
          status?: string
          total_items?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "import_jobs_brain_id_fkey"
            columns: ["brain_id"]
            isOneToOne: false
            referencedRelation: "brains"
            referencedColumns: ["id"]
          },
        ]
      }
      internal_execute_artifacts: {
        Row: {
          action_type: string
          created_at: string
          id: string
          owner_id: string
          payload: NonNullable<Json>
          risk_level: string
          rolled_back_at: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          created_at?: string
          id?: string
          owner_id: string
          payload?: NonNullable<Json>
          risk_level: string
          rolled_back_at?: string | null
          title: string
        }
        Update: {
          action_type?: string
          created_at?: string
          id?: string
          owner_id?: string
          payload?: NonNullable<Json>
          risk_level?: string
          rolled_back_at?: string | null
          title?: string
        }
        Relationships: []
      }
      jack_action_previews: {
        Row: {
          action_type: string | null
          brain_id: string | null
          cancelled_at: string | null
          confirmed_action_id: string | null
          confirmed_at: string | null
          created_at: string
          description: string | null
          expires_at: string | null
          id: string
          idempotency_key: string | null
          metadata: NonNullable<Json>
          preview_id: string
          preview_payload: NonNullable<Json>
          priority: string | null
          source: string
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_type?: string | null
          brain_id?: string | null
          cancelled_at?: string | null
          confirmed_action_id?: string | null
          confirmed_at?: string | null
          created_at?: string
          description?: string | null
          expires_at?: string | null
          id?: string
          idempotency_key?: string | null
          metadata?: NonNullable<Json>
          preview_id: string
          preview_payload?: NonNullable<Json>
          priority?: string | null
          source?: string
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          action_type?: string | null
          brain_id?: string | null
          cancelled_at?: string | null
          confirmed_action_id?: string | null
          confirmed_at?: string | null
          created_at?: string
          description?: string | null
          expires_at?: string | null
          id?: string
          idempotency_key?: string | null
          metadata?: NonNullable<Json>
          preview_id?: string
          preview_payload?: NonNullable<Json>
          priority?: string | null
          source?: string
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      jack_memory_documents: {
        Row: {
          approved_at: string | null
          archived_at: string | null
          content_hash: string
          content_markdown: string
          created_at: string
          id: string
          imported_at: string
          metadata: NonNullable<Json>
          source_filename: string | null
          status: string
          title: string
          updated_at: string
          user_id: string
          version: string | null
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          archived_at?: string | null
          content_hash: string
          content_markdown: string
          created_at?: string
          id?: string
          imported_at?: string
          metadata?: NonNullable<Json>
          source_filename?: string | null
          status?: string
          title: string
          updated_at?: string
          user_id: string
          version?: string | null
        }
        Update: {
          approved_at?: string | null
          archived_at?: string | null
          content_hash?: string
          content_markdown?: string
          created_at?: string
          id?: string
          imported_at?: string
          metadata?: NonNullable<Json>
          source_filename?: string | null
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
          version?: string | null
        }
        Relationships: []
      }
      jack_memory_entries: {
        Row: {
          approved_at: string | null
          archived_at: string | null
          brain_id: string | null
          category: string
          confidence: number | null
          content: string
          created_at: string
          id: string
          importance: string
          last_used_at: string | null
          metadata: NonNullable<Json>
          normalized_content: string | null
          project_id: string | null
          project_name: string | null
          sensitivity: string
          source: string
          source_conversation_id: string | null
          source_message_id: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          archived_at?: string | null
          brain_id?: string | null
          category?: string
          confidence?: number | null
          content: string
          created_at?: string
          id?: string
          importance?: string
          last_used_at?: string | null
          metadata?: NonNullable<Json>
          normalized_content?: string | null
          project_id?: string | null
          project_name?: string | null
          sensitivity?: string
          source?: string
          source_conversation_id?: string | null
          source_message_id?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          approved_at?: string | null
          archived_at?: string | null
          brain_id?: string | null
          category?: string
          confidence?: number | null
          content?: string
          created_at?: string
          id?: string
          importance?: string
          last_used_at?: string | null
          metadata?: NonNullable<Json>
          normalized_content?: string | null
          project_id?: string | null
          project_name?: string | null
          sensitivity?: string
          source?: string
          source_conversation_id?: string | null
          source_message_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      jack_voice_generations: {
        Row: {
          brain_id: string | null
          created_at: string
          daily_operating_brief_id: string | null
          error_text: string | null
          generated_at: string | null
          id: string
          metadata: NonNullable<Json>
          model_id: string | null
          played_at: string | null
          provider: string
          status: string
          text_char_count: number
          text_hash: string
          updated_at: string
          user_id: string
          voice_id_preview: string | null
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          created_at?: string
          daily_operating_brief_id?: string | null
          error_text?: string | null
          generated_at?: string | null
          id?: string
          metadata?: NonNullable<Json>
          model_id?: string | null
          played_at?: string | null
          provider?: string
          status?: string
          text_char_count?: number
          text_hash: string
          updated_at?: string
          user_id: string
          voice_id_preview?: string | null
        }
        Update: {
          brain_id?: string | null
          created_at?: string
          daily_operating_brief_id?: string | null
          error_text?: string | null
          generated_at?: string | null
          id?: string
          metadata?: NonNullable<Json>
          model_id?: string | null
          played_at?: string | null
          provider?: string
          status?: string
          text_char_count?: number
          text_hash?: string
          updated_at?: string
          user_id?: string
          voice_id_preview?: string | null
        }
        Relationships: []
      }
      knowledge_chunks: {
        Row: {
          brain_id: string
          chunk_index: number
          content: string
          created_at: string
          embedded_at: string | null
          embedding: string | null
          embedding_error: string | null
          embedding_model: string | null
          embedding_status: string
          id: string
          metadata: NonNullable<Json>
          node_id: string | null
          source_id: string
          token_estimate: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id: string
          chunk_index?: number
          content: string
          created_at?: string
          embedded_at?: string | null
          embedding?: string | null
          embedding_error?: string | null
          embedding_model?: string | null
          embedding_status?: string
          id?: string
          metadata?: NonNullable<Json>
          node_id?: string | null
          source_id: string
          token_estimate?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          brain_id?: string
          chunk_index?: number
          content?: string
          created_at?: string
          embedded_at?: string | null
          embedding?: string | null
          embedding_error?: string | null
          embedding_model?: string | null
          embedding_status?: string
          id?: string
          metadata?: NonNullable<Json>
          node_id?: string | null
          source_id?: string
          token_estimate?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_chunks_brain_id_fkey"
            columns: ["brain_id"]
            isOneToOne: false
            referencedRelation: "brains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "knowledge_chunks_node_id_fkey"
            columns: ["node_id"]
            isOneToOne: false
            referencedRelation: "brain_nodes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "knowledge_chunks_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "knowledge_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_sources: {
        Row: {
          brain_id: string
          content_hash: string | null
          created_at: string
          description: string | null
          extracted_text: string | null
          file_name: string | null
          file_path: string | null
          file_size: number | null
          id: string
          metadata: NonNullable<Json>
          mime_type: string | null
          node_id: string | null
          source_type: string
          status: string
          summary: string | null
          tags: string[]
          title: string
          updated_at: string
          url: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id: string
          content_hash?: string | null
          created_at?: string
          description?: string | null
          extracted_text?: string | null
          file_name?: string | null
          file_path?: string | null
          file_size?: number | null
          id?: string
          metadata?: NonNullable<Json>
          mime_type?: string | null
          node_id?: string | null
          source_type: string
          status?: string
          summary?: string | null
          tags?: string[]
          title: string
          updated_at?: string
          url?: string | null
          user_id: string
        }
        Update: {
          brain_id?: string
          content_hash?: string | null
          created_at?: string
          description?: string | null
          extracted_text?: string | null
          file_name?: string | null
          file_path?: string | null
          file_size?: number | null
          id?: string
          metadata?: NonNullable<Json>
          mime_type?: string | null
          node_id?: string | null
          source_type?: string
          status?: string
          summary?: string | null
          tags?: string[]
          title?: string
          updated_at?: string
          url?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "knowledge_sources_brain_id_fkey"
            columns: ["brain_id"]
            isOneToOne: false
            referencedRelation: "brains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "knowledge_sources_node_id_fkey"
            columns: ["node_id"]
            isOneToOne: false
            referencedRelation: "brain_nodes"
            referencedColumns: ["id"]
          },
        ]
      }
      learning_loop_suggestions: {
        Row: {
          applied_object_id: string | null
          applied_object_type: string | null
          brain_id: string | null
          created_at: string
          description: string | null
          id: string
          metadata: NonNullable<Json>
          project_id: string | null
          result_review_item_id: string
          risk_level: string | null
          suggested_payload: NonNullable<Json>
          suggestion_status: string
          suggestion_type: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          applied_object_id?: string | null
          applied_object_type?: string | null
          brain_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          metadata?: NonNullable<Json>
          project_id?: string | null
          result_review_item_id: string
          risk_level?: string | null
          suggested_payload?: NonNullable<Json>
          suggestion_status?: string
          suggestion_type: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          applied_object_id?: string | null
          applied_object_type?: string | null
          brain_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          metadata?: NonNullable<Json>
          project_id?: string | null
          result_review_item_id?: string
          risk_level?: string | null
          suggested_payload?: NonNullable<Json>
          suggestion_status?: string
          suggestion_type?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "learning_loop_suggestions_result_review_item_id_fkey"
            columns: ["result_review_item_id"]
            isOneToOne: false
            referencedRelation: "result_review_items"
            referencedColumns: ["id"]
          },
        ]
      }
      live_events: {
        Row: {
          brain_id: string | null
          created_at: string
          description: string | null
          event_type: string
          id: string
          is_read: boolean
          payload: NonNullable<Json>
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          created_at?: string
          description?: string | null
          event_type: string
          id?: string
          is_read?: boolean
          payload?: NonNullable<Json>
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          brain_id?: string | null
          created_at?: string
          description?: string | null
          event_type?: string
          id?: string
          is_read?: boolean
          payload?: NonNullable<Json>
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "live_events_brain_id_fkey"
            columns: ["brain_id"]
            isOneToOne: false
            referencedRelation: "brains"
            referencedColumns: ["id"]
          },
        ]
      }
      master_snapshot_versions: {
        Row: {
          approved_at: string | null
          brain_id: string | null
          changes: NonNullable<Json>
          created_at: string
          id: string
          markdown_content: string
          metadata: NonNullable<Json>
          previous_version_id: string | null
          reason: string | null
          rejected_at: string | null
          source: string
          source_id: string | null
          summary: string | null
          title: string
          updated_at: string
          user_id: string
          version_label: string
          version_status: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          brain_id?: string | null
          changes?: NonNullable<Json>
          created_at?: string
          id?: string
          markdown_content: string
          metadata?: NonNullable<Json>
          previous_version_id?: string | null
          reason?: string | null
          rejected_at?: string | null
          source?: string
          source_id?: string | null
          summary?: string | null
          title?: string
          updated_at?: string
          user_id: string
          version_label: string
          version_status?: string
        }
        Update: {
          approved_at?: string | null
          brain_id?: string | null
          changes?: NonNullable<Json>
          created_at?: string
          id?: string
          markdown_content?: string
          metadata?: NonNullable<Json>
          previous_version_id?: string | null
          reason?: string | null
          rejected_at?: string | null
          source?: string
          source_id?: string | null
          summary?: string | null
          title?: string
          updated_at?: string
          user_id?: string
          version_label?: string
          version_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "master_snapshot_versions_previous_version_id_fkey"
            columns: ["previous_version_id"]
            isOneToOne: false
            referencedRelation: "master_snapshot_versions"
            referencedColumns: ["id"]
          },
        ]
      }
      mvp_build_projects: {
        Row: {
          brain_id: string | null
          build_engine_handoff_id: string | null
          company_blueprint_id: string | null
          company_os_profile_id: string | null
          created_at: string
          data_model: NonNullable<Json>
          id: string
          idea_summary: string
          integrations: NonNullable<Json>
          main_problem: string | null
          metadata: NonNullable<Json>
          mvp_scope: NonNullable<Json>
          recommended_engine: string | null
          risks: NonNullable<Json>
          roadmap: NonNullable<Json>
          screens: NonNullable<Json>
          status: string
          success_criteria: NonNullable<Json>
          target_users: string[]
          title: string
          updated_at: string
          user_id: string
          user_roles: NonNullable<Json>
          value_proposition: string | null
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          build_engine_handoff_id?: string | null
          company_blueprint_id?: string | null
          company_os_profile_id?: string | null
          created_at?: string
          data_model?: NonNullable<Json>
          id?: string
          idea_summary: string
          integrations?: NonNullable<Json>
          main_problem?: string | null
          metadata?: NonNullable<Json>
          mvp_scope?: NonNullable<Json>
          recommended_engine?: string | null
          risks?: NonNullable<Json>
          roadmap?: NonNullable<Json>
          screens?: NonNullable<Json>
          status?: string
          success_criteria?: NonNullable<Json>
          target_users?: string[]
          title: string
          updated_at?: string
          user_id: string
          user_roles?: NonNullable<Json>
          value_proposition?: string | null
        }
        Update: {
          brain_id?: string | null
          build_engine_handoff_id?: string | null
          company_blueprint_id?: string | null
          company_os_profile_id?: string | null
          created_at?: string
          data_model?: NonNullable<Json>
          id?: string
          idea_summary?: string
          integrations?: NonNullable<Json>
          main_problem?: string | null
          metadata?: NonNullable<Json>
          mvp_scope?: NonNullable<Json>
          recommended_engine?: string | null
          risks?: NonNullable<Json>
          roadmap?: NonNullable<Json>
          screens?: NonNullable<Json>
          status?: string
          success_criteria?: NonNullable<Json>
          target_users?: string[]
          title?: string
          updated_at?: string
          user_id?: string
          user_roles?: NonNullable<Json>
          value_proposition?: string | null
        }
        Relationships: []
      }
      n8n_execution_logs: {
        Row: {
          automation_action_id: string | null
          brain_id: string | null
          created_at: string
          error_text: string | null
          execution_mode: string
          id: string
          metadata: NonNullable<Json>
          project_id: string | null
          receipt_json: Json | null
          request_payload: Json | null
          response_body: Json | null
          response_status: number | null
          runbook_instance_id: string | null
          success: boolean
          user_id: string
          workflow_registry_id: string | null
        }
        ComputedFields: never
        Insert: {
          automation_action_id?: string | null
          brain_id?: string | null
          created_at?: string
          error_text?: string | null
          execution_mode?: string
          id?: string
          metadata?: NonNullable<Json>
          project_id?: string | null
          receipt_json?: Json | null
          request_payload?: Json | null
          response_body?: Json | null
          response_status?: number | null
          runbook_instance_id?: string | null
          success?: boolean
          user_id: string
          workflow_registry_id?: string | null
        }
        Update: {
          automation_action_id?: string | null
          brain_id?: string | null
          created_at?: string
          error_text?: string | null
          execution_mode?: string
          id?: string
          metadata?: NonNullable<Json>
          project_id?: string | null
          receipt_json?: Json | null
          request_payload?: Json | null
          response_body?: Json | null
          response_status?: number | null
          runbook_instance_id?: string | null
          success?: boolean
          user_id?: string
          workflow_registry_id?: string | null
        }
        Relationships: []
      }
      n8n_workflow_registry: {
        Row: {
          brain_id: string | null
          created_at: string
          expected_input_schema: Json | null
          expected_output_schema: Json | null
          hmac_last_verified_at: string | null
          hmac_secret_env_key: string | null
          hmac_signing_enabled: boolean
          hmac_status: string | null
          id: string
          last_manual_test_at: string | null
          last_manual_test_status: string | null
          last_real_execution_at: string | null
          last_real_execution_status: string | null
          linked_action_types: NonNullable<Json>
          metadata: NonNullable<Json>
          notes: string | null
          project_id: string | null
          real_execution_enabled: boolean
          requires_telegram_approval: boolean
          risk_level: string
          status: string
          tool_link_id: string | null
          updated_at: string
          user_id: string
          verification_method: string | null
          webhook_environment: string
          webhook_method: string
          webhook_production_url: string | null
          webhook_test_url: string | null
          webhook_url: string | null
          workflow_description: string | null
          workflow_name: string
          workflow_url: string | null
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          created_at?: string
          expected_input_schema?: Json | null
          expected_output_schema?: Json | null
          hmac_last_verified_at?: string | null
          hmac_secret_env_key?: string | null
          hmac_signing_enabled?: boolean
          hmac_status?: string | null
          id?: string
          last_manual_test_at?: string | null
          last_manual_test_status?: string | null
          last_real_execution_at?: string | null
          last_real_execution_status?: string | null
          linked_action_types?: NonNullable<Json>
          metadata?: NonNullable<Json>
          notes?: string | null
          project_id?: string | null
          real_execution_enabled?: boolean
          requires_telegram_approval?: boolean
          risk_level?: string
          status?: string
          tool_link_id?: string | null
          updated_at?: string
          user_id: string
          verification_method?: string | null
          webhook_environment?: string
          webhook_method?: string
          webhook_production_url?: string | null
          webhook_test_url?: string | null
          webhook_url?: string | null
          workflow_description?: string | null
          workflow_name: string
          workflow_url?: string | null
        }
        Update: {
          brain_id?: string | null
          created_at?: string
          expected_input_schema?: Json | null
          expected_output_schema?: Json | null
          hmac_last_verified_at?: string | null
          hmac_secret_env_key?: string | null
          hmac_signing_enabled?: boolean
          hmac_status?: string | null
          id?: string
          last_manual_test_at?: string | null
          last_manual_test_status?: string | null
          last_real_execution_at?: string | null
          last_real_execution_status?: string | null
          linked_action_types?: NonNullable<Json>
          metadata?: NonNullable<Json>
          notes?: string | null
          project_id?: string | null
          real_execution_enabled?: boolean
          requires_telegram_approval?: boolean
          risk_level?: string
          status?: string
          tool_link_id?: string | null
          updated_at?: string
          user_id?: string
          verification_method?: string | null
          webhook_environment?: string
          webhook_method?: string
          webhook_production_url?: string | null
          webhook_test_url?: string | null
          webhook_url?: string | null
          workflow_description?: string | null
          workflow_name?: string
          workflow_url?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      project_console_configs: {
        Row: {
          block_order: NonNullable<Json>
          block_settings: NonNullable<Json>
          brain_id: string | null
          console_name: string
          created_at: string
          id: string
          metadata: NonNullable<Json>
          preset: string
          project_id: string | null
          project_priority: string
          updated_at: string
          user_id: string
          visible_blocks: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          block_order?: NonNullable<Json>
          block_settings?: NonNullable<Json>
          brain_id?: string | null
          console_name?: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          preset?: string
          project_id?: string | null
          project_priority?: string
          updated_at?: string
          user_id: string
          visible_blocks?: NonNullable<Json>
        }
        Update: {
          block_order?: NonNullable<Json>
          block_settings?: NonNullable<Json>
          brain_id?: string | null
          console_name?: string
          created_at?: string
          id?: string
          metadata?: NonNullable<Json>
          preset?: string
          project_id?: string | null
          project_priority?: string
          updated_at?: string
          user_id?: string
          visible_blocks?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "project_console_configs_brain_id_fkey"
            columns: ["brain_id"]
            isOneToOne: false
            referencedRelation: "brains"
            referencedColumns: ["id"]
          },
        ]
      }
      project_knowledge_sources: {
        Row: {
          brain_id: string | null
          category: string
          created_at: string
          description: string | null
          external_drive_name: string | null
          id: string
          importance: string
          local_path: string | null
          metadata: NonNullable<Json>
          project_id: string | null
          prompt_execution_log_id: string | null
          roadmap_item_id: string | null
          runbook_instance_id: string | null
          source_type: string
          source_url: string | null
          status: string
          tags: NonNullable<Json>
          task_id: string | null
          title: string
          tool_link_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          category?: string
          created_at?: string
          description?: string | null
          external_drive_name?: string | null
          id?: string
          importance?: string
          local_path?: string | null
          metadata?: NonNullable<Json>
          project_id?: string | null
          prompt_execution_log_id?: string | null
          roadmap_item_id?: string | null
          runbook_instance_id?: string | null
          source_type?: string
          source_url?: string | null
          status?: string
          tags?: NonNullable<Json>
          task_id?: string | null
          title: string
          tool_link_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          brain_id?: string | null
          category?: string
          created_at?: string
          description?: string | null
          external_drive_name?: string | null
          id?: string
          importance?: string
          local_path?: string | null
          metadata?: NonNullable<Json>
          project_id?: string | null
          prompt_execution_log_id?: string | null
          roadmap_item_id?: string | null
          runbook_instance_id?: string | null
          source_type?: string
          source_url?: string | null
          status?: string
          tags?: NonNullable<Json>
          task_id?: string | null
          title?: string
          tool_link_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      project_links: {
        Row: {
          brain_id: string
          category: string | null
          created_at: string
          description: string | null
          id: string
          link_type: string
          notes: string | null
          relation_type: string | null
          status: string | null
          target_brain_id: string | null
          target_id: string | null
          target_table: string | null
          title: string
          tool: string | null
          updated_at: string
          url: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id: string
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          link_type: string
          notes?: string | null
          relation_type?: string | null
          status?: string | null
          target_brain_id?: string | null
          target_id?: string | null
          target_table?: string | null
          title: string
          tool?: string | null
          updated_at?: string
          url?: string | null
          user_id: string
        }
        Update: {
          brain_id?: string
          category?: string | null
          created_at?: string
          description?: string | null
          id?: string
          link_type?: string
          notes?: string | null
          relation_type?: string | null
          status?: string | null
          target_brain_id?: string | null
          target_id?: string | null
          target_table?: string | null
          title?: string
          tool?: string | null
          updated_at?: string
          url?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_links_brain_id_fkey"
            columns: ["brain_id"]
            isOneToOne: false
            referencedRelation: "brains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_links_target_brain_id_fkey"
            columns: ["target_brain_id"]
            isOneToOne: false
            referencedRelation: "brains"
            referencedColumns: ["id"]
          },
        ]
      }
      project_source_mappings: {
        Row: {
          brain_id: string | null
          connector_key: string
          created_at: string
          id: string
          last_seen_at: string | null
          metadata: NonNullable<Json>
          project_key: string
          source_label: string
          source_ref: string | null
          source_type: string
          source_url: string | null
          sync_status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          connector_key: string
          created_at?: string
          id?: string
          last_seen_at?: string | null
          metadata?: NonNullable<Json>
          project_key: string
          source_label: string
          source_ref?: string | null
          source_type: string
          source_url?: string | null
          sync_status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          brain_id?: string | null
          connector_key?: string
          created_at?: string
          id?: string
          last_seen_at?: string | null
          metadata?: NonNullable<Json>
          project_key?: string
          source_label?: string
          source_ref?: string | null
          source_type?: string
          source_url?: string | null
          sync_status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      project_state_snapshots: {
        Row: {
          blockers: string[]
          brain_id: string | null
          created_at: string
          current_state: string
          freshness_status: string
          id: string
          last_completed: string | null
          last_state_update_at: string
          linked_tools: NonNullable<Json>
          metadata: NonNullable<Json>
          next_action: string | null
          priority: string
          project_id: string | null
          project_key: string
          project_name: string
          source_summary: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          blockers?: string[]
          brain_id?: string | null
          created_at?: string
          current_state?: string
          freshness_status?: string
          id?: string
          last_completed?: string | null
          last_state_update_at?: string
          linked_tools?: NonNullable<Json>
          metadata?: NonNullable<Json>
          next_action?: string | null
          priority?: string
          project_id?: string | null
          project_key: string
          project_name: string
          source_summary?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          blockers?: string[]
          brain_id?: string | null
          created_at?: string
          current_state?: string
          freshness_status?: string
          id?: string
          last_completed?: string | null
          last_state_update_at?: string
          linked_tools?: NonNullable<Json>
          metadata?: NonNullable<Json>
          next_action?: string | null
          priority?: string
          project_id?: string | null
          project_key?: string
          project_name?: string
          source_summary?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      project_tool_links: {
        Row: {
          brain_id: string
          connection_mode: string
          connection_status: string
          connection_type: string | null
          created_at: string
          folder_path: string | null
          id: string
          is_recommended: boolean
          is_required: boolean
          last_checked_at: string | null
          last_manual_check_at: string | null
          last_sync_at: string | null
          metadata: NonNullable<Json>
          notes: string | null
          repo_url: string | null
          tool_category: string
          tool_name: string
          updated_at: string
          url: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id: string
          connection_mode?: string
          connection_status?: string
          connection_type?: string | null
          created_at?: string
          folder_path?: string | null
          id?: string
          is_recommended?: boolean
          is_required?: boolean
          last_checked_at?: string | null
          last_manual_check_at?: string | null
          last_sync_at?: string | null
          metadata?: NonNullable<Json>
          notes?: string | null
          repo_url?: string | null
          tool_category?: string
          tool_name: string
          updated_at?: string
          url?: string | null
          user_id: string
        }
        Update: {
          brain_id?: string
          connection_mode?: string
          connection_status?: string
          connection_type?: string | null
          created_at?: string
          folder_path?: string | null
          id?: string
          is_recommended?: boolean
          is_required?: boolean
          last_checked_at?: string | null
          last_manual_check_at?: string | null
          last_sync_at?: string | null
          metadata?: NonNullable<Json>
          notes?: string | null
          repo_url?: string | null
          tool_category?: string
          tool_name?: string
          updated_at?: string
          url?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_tool_links_brain_id_fkey"
            columns: ["brain_id"]
            isOneToOne: false
            referencedRelation: "brains"
            referencedColumns: ["id"]
          },
        ]
      }
      prompt_execution_logs: {
        Row: {
          brain_id: string | null
          created_at: string
          execution_package_id: string | null
          generated_prompt_text: string | null
          generation_goal: string | null
          id: string
          internal_notes: string | null
          last_error: string | null
          metadata: NonNullable<Json>
          parent_execution_log_id: string | null
          project_id: string | null
          prompt_content: string
          prompt_title: string
          receipt_json: Json | null
          result_text: string | null
          result_type: string | null
          retry_count: number
          roadmap_item_id: string | null
          status: string
          target_tool: string
          task_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          created_at?: string
          execution_package_id?: string | null
          generated_prompt_text?: string | null
          generation_goal?: string | null
          id?: string
          internal_notes?: string | null
          last_error?: string | null
          metadata?: NonNullable<Json>
          parent_execution_log_id?: string | null
          project_id?: string | null
          prompt_content?: string
          prompt_title?: string
          receipt_json?: Json | null
          result_text?: string | null
          result_type?: string | null
          retry_count?: number
          roadmap_item_id?: string | null
          status?: string
          target_tool?: string
          task_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          brain_id?: string | null
          created_at?: string
          execution_package_id?: string | null
          generated_prompt_text?: string | null
          generation_goal?: string | null
          id?: string
          internal_notes?: string | null
          last_error?: string | null
          metadata?: NonNullable<Json>
          parent_execution_log_id?: string | null
          project_id?: string | null
          prompt_content?: string
          prompt_title?: string
          receipt_json?: Json | null
          result_text?: string | null
          result_type?: string | null
          retry_count?: number
          roadmap_item_id?: string | null
          status?: string
          target_tool?: string
          task_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prompt_execution_logs_parent_execution_log_id_fkey"
            columns: ["parent_execution_log_id"]
            isOneToOne: false
            referencedRelation: "prompt_execution_logs"
            referencedColumns: ["id"]
          },
        ]
      }
      result_review_items: {
        Row: {
          brain_id: string | null
          created_at: string
          error_text: string | null
          id: string
          linked_action_id: string | null
          linked_next_prompt_id: string | null
          linked_roadmap_item_id: string | null
          linked_runbook_instance_id: string | null
          linked_workflow_id: string | null
          metadata: NonNullable<Json>
          project_id: string | null
          result_text: string | null
          review_note: string | null
          review_status: string
          risk_level: string | null
          source_id: string | null
          source_type: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          created_at?: string
          error_text?: string | null
          id?: string
          linked_action_id?: string | null
          linked_next_prompt_id?: string | null
          linked_roadmap_item_id?: string | null
          linked_runbook_instance_id?: string | null
          linked_workflow_id?: string | null
          metadata?: NonNullable<Json>
          project_id?: string | null
          result_text?: string | null
          review_note?: string | null
          review_status?: string
          risk_level?: string | null
          source_id?: string | null
          source_type: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          brain_id?: string | null
          created_at?: string
          error_text?: string | null
          id?: string
          linked_action_id?: string | null
          linked_next_prompt_id?: string | null
          linked_roadmap_item_id?: string | null
          linked_runbook_instance_id?: string | null
          linked_workflow_id?: string | null
          metadata?: NonNullable<Json>
          project_id?: string | null
          result_text?: string | null
          review_note?: string | null
          review_status?: string
          risk_level?: string | null
          source_id?: string | null
          source_type?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      roadmap_items: {
        Row: {
          brain_id: string | null
          created_at: string
          description: string | null
          due_date: string | null
          id: string
          metadata: NonNullable<Json>
          order_index: number
          phase: string | null
          priority: string
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          metadata?: NonNullable<Json>
          order_index?: number
          phase?: string | null
          priority?: string
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          brain_id?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          metadata?: NonNullable<Json>
          order_index?: number
          phase?: string | null
          priority?: string
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "roadmap_items_brain_id_fkey"
            columns: ["brain_id"]
            isOneToOne: false
            referencedRelation: "brains"
            referencedColumns: ["id"]
          },
        ]
      }
      runbook_instances: {
        Row: {
          brain_id: string | null
          cancelled_at: string | null
          completed_at: string | null
          created_at: string
          current_step_index: number
          description: string | null
          id: string
          metadata: NonNullable<Json>
          project_id: string | null
          risk_level: string
          started_at: string | null
          status: string
          template_key: string
          title: string
          total_steps: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          cancelled_at?: string | null
          completed_at?: string | null
          created_at?: string
          current_step_index?: number
          description?: string | null
          id?: string
          metadata?: NonNullable<Json>
          project_id?: string | null
          risk_level?: string
          started_at?: string | null
          status?: string
          template_key: string
          title: string
          total_steps?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          brain_id?: string | null
          cancelled_at?: string | null
          completed_at?: string | null
          created_at?: string
          current_step_index?: number
          description?: string | null
          id?: string
          metadata?: NonNullable<Json>
          project_id?: string | null
          risk_level?: string
          started_at?: string | null
          status?: string
          template_key?: string
          title?: string
          total_steps?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      tasks: {
        Row: {
          agent_id: string | null
          brain_id: string | null
          completed_at: string | null
          created_at: string
          description: string | null
          due_date: string | null
          id: string
          node_id: string | null
          priority: string
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_id?: string | null
          brain_id?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          node_id?: string | null
          priority?: string
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          agent_id?: string | null
          brain_id?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          node_id?: string | null
          priority?: string
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_brain_id_fkey"
            columns: ["brain_id"]
            isOneToOne: false
            referencedRelation: "brains"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_node_id_fkey"
            columns: ["node_id"]
            isOneToOne: false
            referencedRelation: "brain_nodes"
            referencedColumns: ["id"]
          },
        ]
      }
      telegram_approval_requests: {
        Row: {
          approval_type: string
          approved_at: string | null
          approved_by: string | null
          automation_action_id: string | null
          brain_id: string | null
          created_at: string
          expired_at: string | null
          id: string
          message_preview: string | null
          metadata: NonNullable<Json>
          n8n_execution_log_id: string | null
          payload_preview: Json | null
          project_id: string | null
          rejected_at: string | null
          rejection_reason: string | null
          requested_at: string | null
          risk_level: string
          runbook_instance_id: string | null
          status: string
          telegram_chat_id: string | null
          telegram_delivery_status: string | null
          telegram_error_text: string | null
          telegram_message_id: string | null
          telegram_receipt_json: Json | null
          telegram_sent_at: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approval_type?: string
          approved_at?: string | null
          approved_by?: string | null
          automation_action_id?: string | null
          brain_id?: string | null
          created_at?: string
          expired_at?: string | null
          id?: string
          message_preview?: string | null
          metadata?: NonNullable<Json>
          n8n_execution_log_id?: string | null
          payload_preview?: Json | null
          project_id?: string | null
          rejected_at?: string | null
          rejection_reason?: string | null
          requested_at?: string | null
          risk_level?: string
          runbook_instance_id?: string | null
          status?: string
          telegram_chat_id?: string | null
          telegram_delivery_status?: string | null
          telegram_error_text?: string | null
          telegram_message_id?: string | null
          telegram_receipt_json?: Json | null
          telegram_sent_at?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          approval_type?: string
          approved_at?: string | null
          approved_by?: string | null
          automation_action_id?: string | null
          brain_id?: string | null
          created_at?: string
          expired_at?: string | null
          id?: string
          message_preview?: string | null
          metadata?: NonNullable<Json>
          n8n_execution_log_id?: string | null
          payload_preview?: Json | null
          project_id?: string | null
          rejected_at?: string | null
          rejection_reason?: string | null
          requested_at?: string | null
          risk_level?: string
          runbook_instance_id?: string | null
          status?: string
          telegram_chat_id?: string | null
          telegram_delivery_status?: string | null
          telegram_error_text?: string | null
          telegram_message_id?: string | null
          telegram_receipt_json?: Json | null
          telegram_sent_at?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      telegram_connection_settings: {
        Row: {
          approval_types: string[] | null
          brain_id: string | null
          chat_id: string
          created_at: string
          default_for_approvals: boolean
          id: string
          is_enabled: boolean
          label: string
          metadata: NonNullable<Json>
          risk_levels: string[] | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approval_types?: string[] | null
          brain_id?: string | null
          chat_id: string
          created_at?: string
          default_for_approvals?: boolean
          id?: string
          is_enabled?: boolean
          label: string
          metadata?: NonNullable<Json>
          risk_levels?: string[] | null
          updated_at?: string
          user_id: string
        }
        Update: {
          approval_types?: string[] | null
          brain_id?: string | null
          chat_id?: string
          created_at?: string
          default_for_approvals?: boolean
          id?: string
          is_enabled?: boolean
          label?: string
          metadata?: NonNullable<Json>
          risk_levels?: string[] | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      telegram_delivery_attempts: {
        Row: {
          approval_request_id: string
          attempt_number: number
          brain_id: string | null
          connection_id: string | null
          created_at: string
          delivery_status: string
          error_text: string | null
          id: string
          receipt_json: Json | null
          telegram_chat_id: string | null
          telegram_message_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          approval_request_id: string
          attempt_number?: number
          brain_id?: string | null
          connection_id?: string | null
          created_at?: string
          delivery_status: string
          error_text?: string | null
          id?: string
          receipt_json?: Json | null
          telegram_chat_id?: string | null
          telegram_message_id?: string | null
          user_id: string
        }
        Update: {
          approval_request_id?: string
          attempt_number?: number
          brain_id?: string | null
          connection_id?: string | null
          created_at?: string
          delivery_status?: string
          error_text?: string | null
          id?: string
          receipt_json?: Json | null
          telegram_chat_id?: string | null
          telegram_message_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ui_operator_actions: {
        Row: {
          action_type: string
          blocked_at: string | null
          brain_id: string | null
          confirmed_at: string | null
          coordinates: Json | null
          created_at: string
          description: string | null
          error_text: string | null
          executed_at: string | null
          failed_at: string | null
          id: string
          input_text_preview: string | null
          metadata: NonNullable<Json>
          requires_confirmation: boolean
          result_text: string | null
          risk_level: string
          route: string | null
          safety_reason: string | null
          selector: string | null
          session_id: string
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          blocked_at?: string | null
          brain_id?: string | null
          confirmed_at?: string | null
          coordinates?: Json | null
          created_at?: string
          description?: string | null
          error_text?: string | null
          executed_at?: string | null
          failed_at?: string | null
          id?: string
          input_text_preview?: string | null
          metadata?: NonNullable<Json>
          requires_confirmation?: boolean
          result_text?: string | null
          risk_level?: string
          route?: string | null
          safety_reason?: string | null
          selector?: string | null
          session_id: string
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          action_type?: string
          blocked_at?: string | null
          brain_id?: string | null
          confirmed_at?: string | null
          coordinates?: Json | null
          created_at?: string
          description?: string | null
          error_text?: string | null
          executed_at?: string | null
          failed_at?: string | null
          id?: string
          input_text_preview?: string | null
          metadata?: NonNullable<Json>
          requires_confirmation?: boolean
          result_text?: string | null
          risk_level?: string
          route?: string | null
          safety_reason?: string | null
          selector?: string | null
          session_id?: string
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ui_operator_actions_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "ui_operator_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      ui_operator_auth_tokens: {
        Row: {
          allowed_routes: NonNullable<Json>
          created_at: string
          expires_at: string
          id: string
          metadata: NonNullable<Json>
          session_id: string
          status: string
          token_hash: string
          updated_at: string
          used_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          allowed_routes?: NonNullable<Json>
          created_at?: string
          expires_at: string
          id?: string
          metadata?: NonNullable<Json>
          session_id: string
          status?: string
          token_hash: string
          updated_at?: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          allowed_routes?: NonNullable<Json>
          created_at?: string
          expires_at?: string
          id?: string
          metadata?: NonNullable<Json>
          session_id?: string
          status?: string
          token_hash?: string
          updated_at?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ui_operator_auth_tokens_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "ui_operator_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      ui_operator_sessions: {
        Row: {
          brain_id: string | null
          browserbase_session_id: string | null
          created_at: string
          current_url: string | null
          ended_at: string | null
          id: string
          last_observation: string | null
          last_observed_at: string | null
          last_screenshot_hash: string | null
          metadata: NonNullable<Json>
          provider: string
          status: string
          target_route: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          browserbase_session_id?: string | null
          created_at?: string
          current_url?: string | null
          ended_at?: string | null
          id?: string
          last_observation?: string | null
          last_observed_at?: string | null
          last_screenshot_hash?: string | null
          metadata?: NonNullable<Json>
          provider?: string
          status?: string
          target_route?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          brain_id?: string | null
          browserbase_session_id?: string | null
          created_at?: string
          current_url?: string | null
          ended_at?: string | null
          id?: string
          last_observation?: string | null
          last_observed_at?: string | null
          last_screenshot_hash?: string | null
          metadata?: NonNullable<Json>
          provider?: string
          status?: string
          target_route?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      warehouses: {
        Row: {
          brain_id: string | null
          commercial_notes: string | null
          covered_sqm: number | null
          created_at: string
          distance_highway_km: number | null
          distance_logistics_hub_km: number | null
          distance_port_km: number | null
          doors_count: number | null
          has_overhead_crane: boolean
          heavy_vehicle_access: boolean
          id: string
          industrial_zone: string | null
          intended_use: string | null
          internal_height_m: number | null
          latitude: number | null
          longitude: number | null
          municipality: string | null
          name: string
          outdoor_area_sqm: number | null
          overhead_crane_capacity_kg: number | null
          property_status: string | null
          province: string | null
          rent_price: number | null
          sale_price: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          brain_id?: string | null
          commercial_notes?: string | null
          covered_sqm?: number | null
          created_at?: string
          distance_highway_km?: number | null
          distance_logistics_hub_km?: number | null
          distance_port_km?: number | null
          doors_count?: number | null
          has_overhead_crane?: boolean
          heavy_vehicle_access?: boolean
          id?: string
          industrial_zone?: string | null
          intended_use?: string | null
          internal_height_m?: number | null
          latitude?: number | null
          longitude?: number | null
          municipality?: string | null
          name: string
          outdoor_area_sqm?: number | null
          overhead_crane_capacity_kg?: number | null
          property_status?: string | null
          province?: string | null
          rent_price?: number | null
          sale_price?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          brain_id?: string | null
          commercial_notes?: string | null
          covered_sqm?: number | null
          created_at?: string
          distance_highway_km?: number | null
          distance_logistics_hub_km?: number | null
          distance_port_km?: number | null
          doors_count?: number | null
          has_overhead_crane?: boolean
          heavy_vehicle_access?: boolean
          id?: string
          industrial_zone?: string | null
          intended_use?: string | null
          internal_height_m?: number | null
          latitude?: number | null
          longitude?: number | null
          municipality?: string | null
          name?: string
          outdoor_area_sqm?: number | null
          overhead_crane_capacity_kg?: number | null
          property_status?: string | null
          province?: string | null
          rent_price?: number | null
          sale_price?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "warehouses_brain_id_fkey"
            columns: ["brain_id"]
            isOneToOne: false
            referencedRelation: "brains"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      match_knowledge_chunks: {
        Args: {
          match_brain_id?: string
          match_count?: number
          match_threshold?: number
          query_embedding: string
        }
        Returns: {
          brain_id: string
          chunk_id: string
          content: string
          node_id: string
          similarity: number
          source_id: string
          source_tags: string[]
          source_title: string
          source_type: string
        }[]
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
