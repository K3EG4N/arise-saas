export interface ITeamMember {
  teamMemberId: string;
  name: string;
  dni: string;
  code: string;
  position: string;
  startDate: string;
  endDate: string;
  photo?: string | null;
}

export interface ITeamMemberFilter {
  skip: number;
  take: number;
  search?: string;
}
