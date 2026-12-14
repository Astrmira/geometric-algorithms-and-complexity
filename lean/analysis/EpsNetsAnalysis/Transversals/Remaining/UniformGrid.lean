module

public import EpsNetsAnalysis.Transversals.Remaining.EntropyUpper

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {d h : ℕ} {I J : Type} [Fintype I] [Nonempty I] [Fintype J]

def equidistributed (I : Type) [Fintype I] [Nonempty I] : Law I where
  mass _ := 1/(Fintype.card I:ℝ)
  nonneg _ := by positivity
  total := by
    rw [sum_const,card_univ,nsmul_eq_mul]
    have a : (0:ℝ) < Fintype.card I := by positivity
    field_simp

theorem uniform_cell_mass (f : I → J) (w : J) :
    (pushed (equidistributed I) f).mass w =
      ((univ.filter (fun i => f i = w)).card:ℝ)/Fintype.card I := by
  simp [pushed,equidistributed,sum_const,nsmul_eq_mul,div_eq_mul_inv]

theorem small_fibers (f : I → J) {q : ℕ} (qp : 0 < q)
    (count : ∀ w, q * (univ.filter (fun i => f i = w)).card ≤ Fintype.card I) :
    entropy (pushed (equidistributed I) f).mass ≤ log ((Fintype.card J:ℝ)/q) := by
  let P := pushed (equidistributed I) f
  let k := log ((Fintype.card J:ℝ)/q)
  have qpos : (0:ℝ) < q := by exact_mod_cast qp
  have jpos : (0:ℝ) < Fintype.card J := by
    let _ : Nonempty J := ⟨f (Classical.arbitrary I)⟩
    positivity
  have a (w : J) (_ : w ∈ univ) :
      P.mass w * log (Fintype.card J * P.mass w) ≤ P.mass w * k := by
    rcases (P.nonneg w).eq_or_lt with l|l
    · rw [← l,zero_mul,zero_mul]
    apply mul_le_mul_of_nonneg_left _ l.le
    apply log_le_log (mul_pos jpos l)
    rw [← mul_one_div]
    apply mul_le_mul_of_nonneg_left _ jpos.le
    unfold P
    rw [uniform_cell_mass,div_le_div_iff₀ (by positivity) qpos,mul_comm,one_mul]
    exact_mod_cast count w
  have b := sum_le_sum a
  rwa [← sum_mul,P.total,one_mul] at b

def UniformHits (x : I → Point d) (r : ℝ) (U : Finset I) :=
  ∀ (c : Point d) (ρ : ℝ), 0 < ρ →
    (Fintype.card I:ℝ)/r ≤ (univ.filter fun i => sqdist (x i) c < ρ).card →
    ∃ i ∈ U, sqdist (x i) c < ρ

def Realizes (d h : ℕ) (r D k : ℝ) :=
  ∃ (I : Type) (_ : Fintype I) (_ : Nonempty I) (x : I → Point d),
    Function.Injective x ∧
    (∀ a i, 0 ≤ x a i ∧ x a i ≤ 2^h) ∧
    entropy (pushed (equidistributed I) (cell h ∘ x)).mass ≤ D ∧
    ∀ U, UniformHits x r U → k ≤ U.card

theorem deep_box {w : Cube d h} {x : Point d} (a : Deep w x) (i) :
    0 ≤ x i ∧ x i ≤ 2^h := by
  have b : ((w i).val:ℝ)+1 ≤ 2^h := by exact_mod_cast (w i).isLt
  exact ⟨(Nat.cast_nonneg _).trans (a i).1.le,(a i).2.le.trans b⟩

theorem deep_id {w : Cube d h} {x : Point d} (a : Deep w x) : cell h x = w :=
  (a.unique (cell_contains h (deep_box a))).symm

theorem witnesses {r D k : ℝ} (x : I → Point d) (f : I → Cube d h)
    (inj : Function.Injective x) (deep : ∀ a, Deep (f a) (x a))
    (budget : entropy (pushed (equidistributed I) f).mass ≤ D)
    (lower : ∀ U, UniformHits x r U → k ≤ U.card) :
    Realizes d h r D k := by
  have e : cell h ∘ x = f := funext fun i => deep_id (deep i)
  exact ⟨I,_,_,x,inj,fun a => deep_box (deep a),e.symm ▸ budget,lower⟩

end
end EpsNets3D.Transversals.GridEntropy
