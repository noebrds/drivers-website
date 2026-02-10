<?xml version="1.0" encoding="UTF-8"?>


<xsl:stylesheet version="1.0" xmlns="http://www.w3.org/1999/xhtml"
                xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
    
    <xsl:output
        method="xml"
        encoding="UTF-8"
        doctype-public="-//W3C//DTD XHTML 1.0 Strict//EN"
        doctype-system="http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd"
        indent="yes"
        />
    
    <xsl:template match="/">
        <html lang="en">
            <head>
                <meta charset="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <link rel="stylesheet" type="text/css" href="../../Styles/driver/driverStyle.css" title="default" />
                <link rel="alternate stylesheet" type="text/css" href="../../Styles/driver/driverStyleAlternate.css"  title="alternate" />
                <title><xsl:value-of select="driver/characteristics/name"/></title>
            </head>
            <body>
                <div class="container">
                    <div class="navbar">
                        <ul class="navbar-list">
                            <li>
                                <a class="link-nav" href="../../index.xhtml">F1 Pilots</a>
                            </li>
                            <li>
                                <a class="link-nav" href="../../Content/Forms/form.xhtml">Create</a>
                            </li>
                            <li>
                                <a class="link-nav" href="">Quiz</a>
                            </li>
                            <li>
                                <a class="link-nav" href="../../Content/Miscellaneous/synoptic.xhtml">Table</a>
                            </li>
                            <li>
                                <a class="link-nav" href="../../Content/Miscellaneous/sitemap.xhtml">Sitemap</a>
                            </li>
                        </ul>
                        <div class="about">
                            <a class="link-nav" href="#">Contact us</a>
                            <ul class="mail-menu">
                                <li>
                                    <a class="link-nav" href="mailto:noe.bordas@etu.univ-poitiers.fr">Noé Bordas</a>
                                </li>
                                <li>
                                    <a class="link-nav" href="mailto:thomas.neupont@etu.univ-poitiers.fr">Thomas Neupont</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div class="profile">
                        <div class="firstSection">
                            <xsl:element name="img">
                                <xsl:attribute name="src">
                                    <xsl:value-of select="driver/characteristics/portrait/@src"/>
                                </xsl:attribute>
                                <xsl:attribute name="alt">
                                    <xsl:value-of select="driver/characteristics/portrait/@alt"/>
                                </xsl:attribute>
                                <xsl:attribute name="class">profilePicture</xsl:attribute>
                            </xsl:element>
                            <div class="descriptionDiv">
                                <h1 class="driverName"><xsl:value-of select="driver/characteristics/name"/></h1>
                                <ul class="infoList">
                                    <xsl:if test="driver/@number">
                                        <li><p><b>Numéro</b>: <xsl:value-of select="driver/@number"/></p></li>
                                    </xsl:if>
                                    <li><p><b>Naissance</b>: <xsl:value-of select="driver/characteristics/birth/@day"/>/<xsl:value-of select="driver/characteristics/birth/@month"/>/<xsl:value-of select="driver/characteristics/birth/@year"/></p></li>
                                </ul>
                                <p class="description">
                                    <xsl:element name="a">
                                        <xsl:attribute name="href">
                                            <xsl:value-of select="driver/characteristics/description/about"/>
                                        </xsl:attribute>
                                        Lien vers la page Wikipédia de <xsl:value-of select="driver/characteristics/name"/>
                                    </xsl:element>
                                </p>
                            </div>
                        </div>
                        <div class="carreer">
                            <h1>Carrière</h1>
                            <div class="teams">
                                <h2>Équipes</h2>
                                <ul>
                                    <xsl:for-each select="driver/stats/teams/team">
                                        <li><xsl:value-of select="@name"/>: <xsl:value-of select="@start"/> -> <xsl:if test="@end"><xsl:value-of select="@end"/></xsl:if></li>
                                    </xsl:for-each>
                                </ul>
                            </div>
                            <xsl:if test="driver/stats/championships/championship">
                                
                                <div class="championships">
                                    <h2>Titres de Champion du monde</h2>
                                    <ul>
                                        
                                        <!--<xsl:for-each-group select="driver/stats/championships/championship" group-by="@titles">
                                             <xsl:for-each select="@project">
                                             <li><xsl:value-of select="@project/@year"/></li>
                                             </xsl:for-each>
                                             <li>En <xsl:value-of select="@titles/@year"/> avec <xsl:for-each select="driver/stats/teams/team">
                                             <xsl:choose>
                                             <xsl:when test="@end">
                                             <xsl:if test="(team/start &lt; championship/year) and (team/end &gt; championship/year)">
                                             <xsl:value-of select="@name"/>
                                             </xsl:if>
                                             </xsl:when>
                                             <xsl:otherwise>
                                             <xsl:if test="start &lt; year">
                                             <xsl:value-of select="@name"/>
                                             </xsl:if>
                                             <xsl:value-of select="team/@start"/>
                                             </xsl:otherwise>
                                             </xsl:choose>
                                             </xsl:for-each> avec un total de <xsl:value-of select="@titles/@points"/> points</li>
                                             </xsl:for-each-group>-->
                                        <xsl:for-each select="driver/stats/championships/championship">
                                            
                                            <li>En <xsl:value-of select="@year"/> avec
                                                <xsl:variable name="year" select="@year"></xsl:variable>
                                                <xsl:for-each select="../../teams/team">
                                                    <xsl:choose>
                                                        <xsl:when test="@end">
                                                            <xsl:if test="@start&lt;=$year and @end&gt;=$year">
                                                                <xsl:value-of select="@name"/>
                                                            </xsl:if>
                                                        </xsl:when>
                                                        <xsl:otherwise>
                                                            <xsl:if test="@start&lt;=$year">
                                                                <xsl:value-of select="@name"/>
                                                            </xsl:if>
                                                        </xsl:otherwise>
                                                    </xsl:choose>
                                                    
                                                </xsl:for-each>                                            
                                                avec un total de <xsl:value-of select="@points"/> points.
                                            </li>
                                        </xsl:for-each>
                                    </ul>
                                </div>
                            </xsl:if>
                            <xsl:if test="driver/stats/championships/championship">
                                <div class="wins">
                                    <h2>Victoires en Formule 1</h2>
                                    <ul>
                                        <xsl:for-each select="driver/stats/wins/win">
                                            <li>En <xsl:value-of select="@year"/> lors du grand prix <xsl:value-of select="@grand_prix"/> sur le circuit "<xsl:value-of select="@track"/>"</li>
                                        </xsl:for-each>
                                    </ul>
                                </div>
                            </xsl:if>
                        </div>
                    </div>
                </div>
            </body>
        </html>
        
    </xsl:template>
    
</xsl:stylesheet>