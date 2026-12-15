module

public import EpsNetsAnalysis.Transversals.Polar16.Greedy

@[expose] public section

namespace EpsNets3D.Transversals.Polar16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Embedding16

variable {X Y I J U A B V W : Type} {n d h m k q r s : ℕ} {x y z a b t H : ℝ}


variable [Fintype W] [Fintype I] [Fintype J] (D : W → I)

def fiberSize (i : I) := Fintype.card {w // D w=i}

abbrev Bucket (s : ℕ) := (i : I) × Fin (fiberSize D i/s + 1)

theorem sizes : ∑ i,fiberSize D i = Fintype.card W := by
  rw [←Fintype.card_congr (Equiv.sigmaFiberEquiv D),Fintype.card_sigma]
  rfl

theorem buckets (p : 0 < s) (a : Fintype.card W ≤ h*s) :
    Fintype.card (Bucket D s) ≤ h+Fintype.card I := by
  simp only [Bucket,Fintype.card_sigma,Fintype.card_fin,sum_add_distrib,
    sum_const,card_univ,smul_eq_mul,mul_one]
  refine Nat.add_le_add_right (Nat.le_of_mul_le_mul_right ?_ p) _
  rw [sum_mul]
  exact (sum_le_sum (fun i _ => Nat.div_mul_le_self (fiberSize D i) s)).trans
    ((sizes D).le.trans a)

def rank (w : W) := (Fintype.equivFin {v // D v=D w} ⟨w,rfl⟩).val

omit [Fintype I] in
theorem unique_rank (v w : W) (e : D v=D w) (h : rank D v=rank D w) : v=w := by
  let f (i : I) (x : W) (l : D x=i) := (Fintype.equivFin {v // D v=i} ⟨x,l⟩).val
  have u (i : I) (l : D v=i) : rank D v=f i v l := by subst i;rfl
  rw [u _ e] at h
  exact congrArg Subtype.val ((Fintype.equivFin {v // D v=D w}).injective
    (show Fintype.equivFin _ ⟨v,e⟩ = Fintype.equivFin _ ⟨w,rfl⟩ from Fin.ext h))

def bucket (s : ℕ) (w : W) : Bucket D s :=
  ⟨D w,rank D w/s,Nat.lt_succ_of_le (Nat.div_le_div_right
    (show rank D w ≤ fiberSize D (D w) from
      (Fintype.equivFin {v // D v=D w} ⟨w,rfl⟩).isLt.le))⟩

theorem adapt [Nonempty I] (p : 0 < s) (a : Fintype.card W ≤ h*s)
    (b : h+Fintype.card I ≤ Fintype.card J) :
    ∃ (f : W → J) (g : J → I),(∀ w,g (f w)=D w) ∧
      ∀ j,(univ.filter (fun w => f w=j)).card ≤ s := by
  obtain ⟨e⟩ : Nonempty (Bucket D s ↪ J) :=
    Function.Embedding.nonempty_of_card_le ((buckets D p a).trans b)
  obtain ⟨i⟩ := (inferInstance : Nonempty I)
  let f (w : W) := e (bucket D s w)
  refine ⟨f,Function.extend e Sigma.fst (fun _ => i),fun w =>
    e.injective.extend_apply Sigma.fst (fun _ => i) (bucket D s w),?_⟩
  intro j
  let u (w : W) := rank D w % s
  refine le_trans (card_le_card_of_injOn (t:=range s) u
    (fun x _ => mem_range.mpr (Nat.mod_lt _ p)) ?_) (card_range _).le
  intro x c y l eq
  have k := e.injective ((mem_filter.mp c).2.trans (mem_filter.mp l).2.symm)
  have r : D x=D y := congrArg Sigma.fst k
  have z : rank D x/s=rank D y/s := congrArg (fun a : Bucket D s => a.2.val) k
  apply unique_rank D _ _ r
  change rank D x % s=rank D y % s at eq
  exact (Nat.div_add_mod _ s).symm.trans (by rw [z,eq,Nat.div_add_mod])

end
end EpsNets3D.Transversals.Polar16
