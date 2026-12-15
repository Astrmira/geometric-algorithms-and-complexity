module

public import EpsNetsAnalysis.Transversals.Remaining.BreakRow

@[expose] public section
namespace EpsNets3D.Transversals.HalfPrice
open Finset
open scoped Classical
noncomputable section

variable {I J : Type} {U S : Finset I} {T V : Finset J}
  {x : I → J → ℝ} {r : J → ℝ} {n : ℕ}

def proposals (U : Finset I) (Q : Finset (Finset I)) :=
  insert ∅ ((U ×ˢ Q).image (fun a => insert a.1 a.2))

def table (x : I → J → ℝ) (p : I → ℕ) (r : J → ℝ) (U : Finset I) (T : Finset J) :
    ℕ → Finset (Finset I)
  | 0 => {∅}
  | n+1 => (tails r T).image (fun V =>
      best x p U V (proposals U (table x p r U T n)))

theorem table_size (x : I → J → ℝ) (p : I → ℕ) (r : J → ℝ) (U : Finset I)
    (T : Finset J) (n : ℕ) : (table x p r U T n).card ≤ T.card+1 := by
  cases n with
  | zero => simp [table]
  | succ n => rw [table]; exact card_image_le.trans (tail_size _ _)

theorem proposal_size (x : I → J → ℝ) (p : I → ℕ) (r : J → ℝ) (U : Finset I)
    (T : Finset J) (n : ℕ) :
    (proposals U (table x p r U T n)).card ≤ U.card*(T.card+1)+1 := by
  refine (card_insert_le _ _).trans (Nat.add_le_add_right (card_image_le.trans ?_) _)
  rw [card_product]
  exact Nat.mul_le_mul_left _ (table_size ..)

theorem Between.table (a : Between x r T) (p : I → ℕ) (m : V ∈ tails r T)
    (h : Okay x U S V) (k : S.card ≤ n) :
    ∃ Z ∈ HalfPrice.table x p r U T n, Okay x U Z V ∧ pay p Z ≤ pay p S := by
  induction n generalizing S V with
  | zero =>
    have e : S = ∅ := card_eq_zero.mp (by omega)
    exact ⟨S,by simp [HalfPrice.table,e],h,le_rfl⟩
  | succ n ih =>
    let Q := proposals U (HalfPrice.table x p r U T n)
    refine ⟨best x p U V Q,mem_image_of_mem (fun W => best x p U W Q) m,?_⟩
    suffices ∃ X ∈ Q, Okay x U X V ∧ pay p X ≤ pay p S by
      obtain ⟨X,b,d,t⟩ := this
      have k' := winner p b d
      exact ⟨k'.1,k'.2.trans t⟩
    rcases V.eq_empty_or_nonempty with e|u
    · exact ⟨∅,mem_insert_self _ _,⟨empty_subset _,by simp [e,Serves]⟩,by simp [pay]⟩
    obtain ⟨i,b,W,l,w,z⟩ := a.split m u h.2
    obtain ⟨Y,o,g,f⟩ := ih l ⟨(erase_subset i S).trans h.1,w⟩
      (by have t := card_erase_add_one b; omega)
    refine ⟨insert i Y,mem_insert_of_mem (mem_image.mpr
      ⟨(i,Y),mem_product.mpr ⟨h.1 b,o⟩,rfl⟩),⟨insert_subset (h.1 b) g.1,?_⟩,?_⟩
    · intro v j
      rcases z v j with r|r
      · obtain ⟨i',q,t⟩ := g.2 v r
        exact ⟨i',mem_insert_of_mem q,t⟩
      exact ⟨i,mem_insert_self _ _,r⟩
    rw [← singleton_union]
    have e := pay_add p {i} Y
    have t : pay p {i} = p i := by simp [pay]
    have g' : p i + pay p (S.erase i) = pay p S := add_sum_erase _ p b
    omega

def resolve (x : I → J → ℝ) (p : I → ℕ) (r : J → ℝ) (U : Finset I) (T : Finset J) :=
  best x p U T (table x p r U T U.card)

theorem Between.solve (a : Between x r T) (p : I → ℕ) (h : Okay x U S T) :
    Okay x U (resolve x p r U T) T ∧ pay p (resolve x p r U T) ≤ pay p S := by
  obtain ⟨_,m,s,q⟩ := a.table p (tail_all _ _) h (card_le_card h.1)
  have k := winner p m s
  exact ⟨k.1,k.2.trans q⟩

end
end EpsNets3D.Transversals.HalfPrice
