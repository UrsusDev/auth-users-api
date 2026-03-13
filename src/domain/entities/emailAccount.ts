export interface IEmailAccountProps {
    id?: number | null;
    user_id?: number | null;
    email?: string | null;
    provider?: string | null;
    password?: string | null;
    port?: number | null;
    is_primary?: boolean | null;
    is_active?: boolean | null;
    registered_at?: Date | null;
    registered_by?: number | null;
    updated_at?: Date | null;
    updated_by?: number | null;
}

export class EmailAccount {
    readonly id?: number | null;
    user_id?: number | null;
    email?: string | null;
    provider?: string | null;
    password?: string | null;
    port?: number | null;
    is_primary?: boolean | null;
    is_active?: boolean | null;
    registered_at?: Date | null;
    readonly registered_by?: number | null;
    updated_at?: Date | null;
    readonly updated_by?: number | null;

    constructor(props: IEmailAccountProps) {
        this.id = props.id;
        this.user_id = props.user_id;
        this.email = props.email;
        this.provider = props.provider;
        this.password = props.password;
        this.port = props.port;
        this.is_primary = props.is_primary ?? false;
        this.is_active = props.is_active ?? true;
        this.registered_at = props.registered_at ?? new Date();
        this.registered_by = props.registered_by;
        this.updated_at = props.updated_at;
        this.updated_by = props.updated_by;
    }
}
