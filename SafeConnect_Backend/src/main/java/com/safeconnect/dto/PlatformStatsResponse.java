package com.safeconnect.dto;

public class PlatformStatsResponse {

    private long registeredUsers;
    private long partnerNgos;
    private long issuesReported;
    private long casesResolved;

    public PlatformStatsResponse(
        long registeredUsers,
        long partnerNgos,
        long issuesReported,
        long casesResolved
    ) {
        this.registeredUsers = registeredUsers;
        this.partnerNgos = partnerNgos;
        this.issuesReported = issuesReported;
        this.casesResolved = casesResolved;
    }

    public long getRegisteredUsers() {
        return registeredUsers;
    }

    public long getPartnerNgos() {
        return partnerNgos;
    }

    public long getIssuesReported() {
        return issuesReported;
    }

    public long getCasesResolved() {
        return casesResolved;
    }
}
