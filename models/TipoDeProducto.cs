using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Runtime.Serialization;

[DataContract(Namespace = "http://tempuri.org/")]
public class TipoDeProducto
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    [DataMember(Order = 0)]
    public int Id { get; set; }

    [Required]
    [DataMember(Order = 1)]
    public string Tipo { get; set; }
}