using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Runtime.Serialization;

[DataContract(Namespace = "http://tempuri.org/")]
public class Producto
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    [DataMember(Order = 0)]
    public int Id { get; set; }

    [Required]
    [DataMember(Order = 1)]
    public int TipoDeProductoId { get; set; }

    [Required]
    [DataMember(Order = 2)]
    public string Descripcion { get; set; }

    [DataMember(Order = 3)]
    public double Valor { get; set; }

    [DataMember(Order = 4)]
    public double costo { get; set; }
}