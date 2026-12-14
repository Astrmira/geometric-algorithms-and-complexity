module

public import EpsNetsAnalysis.Transversals.Remaining.UniformGrid

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {d h : ℕ}

abbrev Piece (d h : ℕ) := Cube d h × (Fin d → Fin 2)

def pieceCell (p : Piece d h) : Cube d (h+1) :=
  fun i => ⟨2*(p.1 i).val+(p.2 i).val,by
    have a := (p.1 i).isLt; have b := (p.2 i).isLt; rw [pow_succ]; omega⟩

def pin (u : Cube d h) : Point d := fun i => 2*(u i).val+1

def piecePoint (p : Piece d h) : Point d := fun i =>
  pin p.1 i + (2*((p.2 i).val:ℝ)-1)/(4*(d:ℝ))

theorem piece_inj : Function.Injective (pieceCell (d:=d) (h:=h)) := by
  intro p q eq
  have bits (i : Fin d) : p.1 i = q.1 i ∧ p.2 i = q.2 i := by
    have v : 2*(p.1 i).val+(p.2 i).val = 2*(q.1 i).val+(q.2 i).val :=
      congrArg Fin.val (congrFun eq i)
    have u := (p.2 i).isLt
    have w := (q.2 i).isLt
    constructor <;> apply Fin.ext <;> omega
  exact Prod.ext (funext fun i => (bits i).1) (funext fun i => (bits i).2)

theorem piece_count (d h : ℕ) :
    Fintype.card (Piece d h) = Fintype.card (Cube d (h+1)) := by
  rw [Fintype.card_prod,count_cells,count_cells,Fintype.card_fun,Fintype.card_fin,Fintype.card_fin,
    pow_succ 2 h,mul_pow]

theorem piece_deep (D : 1 ≤ d) (p : Piece d h) : Deep (pieceCell p) (piecePoint p) := by
  intro i
  have l : 1 ≤ (d:ℝ) := by exact_mod_cast D
  simp only [pieceCell,piecePoint,pin,Nat.cast_add,Nat.cast_mul,Nat.cast_ofNat]
  generalize p.2 i = j
  fin_cases j <;> norm_num <;> constructor <;> (try field_simp) <;> nlinarith

theorem pin_hits (D : 1 ≤ d) (p : Piece d h) (u : Cube d h) :
    sqdist (piecePoint p) (pin u) < 1 ↔ p.1 = u := by
  have dp : 1 ≤ (d:ℝ) := by exact_mod_cast D
  constructor
  · intro hit
    funext i
    have e : (piecePoint p i - pin u i)^2 < 1 := lt_of_le_of_lt
      (single_le_sum (f:=fun j => (piecePoint p j-pin u j)^2) (fun _ _ => sq_nonneg _) (mem_univ i)) hit
    have a := piece_deep D p i
    have t : (2:ℝ)*(p.1 i).val ≤ piecePoint p i ∧ piecePoint p i ≤ 2*(p.1 i).val+2 := by
      simp only [pieceCell,Nat.cast_add,Nat.cast_mul,Nat.cast_ofNat] at a
      have g : ((p.2 i).val:ℝ) ≤ 1 := by exact_mod_cast (show (p.2 i).val ≤ 1 by omega)
      constructor <;> linarith [Nat.cast_nonneg (α:=ℝ) (p.2 i).val]
    apply Fin.ext
    unfold pin at e
    rcases lt_trichotomy (p.1 i).val (u i).val with l|l|l
    · have z : ((p.1 i).val:ℝ)+1 ≤ (u i).val := by exact_mod_cast l
      nlinarith
    · exact l
    · have z : ((u i).val:ℝ)+1 ≤ (p.1 i).val := by exact_mod_cast l
      nlinarith
  · rintro rfl
    have a (i : Fin d) : (piecePoint p i-pin p.1 i)^2 = (1/(4*(d:ℝ)))^2 := by
      rw [piecePoint,add_sub_cancel_left]
      generalize p.2 i = j
      fin_cases j <;> norm_num; ring
    simp only [sqdist,a,sum_const,card_univ,Fintype.card_fin,nsmul_eq_mul]
    field_simp
    linarith

theorem piece_mass (u : Cube d h) :
    (univ.filter (fun p : Piece d h => p.1 = u)).card = 2^d := by
  have eq : univ.filter (fun p : Piece d h => p.1 = u) = {u} ×ˢ univ := by
    ext ⟨x,y⟩; simp [eq_comm]
  rw [eq,card_product,card_singleton,one_mul,card_univ,Fintype.card_fun,
    Fintype.card_fin,Fintype.card_fin]

end
end EpsNets3D.Transversals.GridEntropy
