CREATE OR ALTER PROCEDURE dbo.GetSentimentSummary
AS
BEGIN
    SET NOCOUNT ON;
    SELECT Sentiment, COUNT(*) AS Total
    FROM dbo.ResearchNotes
    GROUP BY Sentiment;
END
