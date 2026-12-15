export interface ITeam {
  teamId: string;
  name: string;
  teamLeaderId: string;
  leaderName: string;
  members?: TeamMember[] | null;
  countMembers: number;
}

export interface TeamMember {
  memberId: string;
  name: string;
  photo?: null;
}
