module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenBracket
public import EpsNetsAnalysis.Transversals.Remaining.ElevenLinks

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {S T F : Finset I} {x y z : I}

omit [Fintype I] in
theorem order_list (T : Finset I) (f : I → ℝ) (o : I)
    (inj : ∀ x ∈ T, ∀ y ∈ T, f x = f y → x = y) :
    ∃ r : ℕ → I, (∀ i, i < T.card → r i ∈ T) ∧
      ∀ i j, i < j → j < T.card → f (r i) < f (r j) := by
  induction T using Finset.strongInductionOn with
  | _ T ih =>
    by_cases ne : T.Nonempty
    · obtain ⟨x,hx,hm⟩ := T.exists_min_image f ne
      obtain ⟨r,a,b⟩ := ih (T.erase x) (erase_ssubset hx)
        (fun u hu w hw => inj u (mem_of_mem_erase hu) w (mem_of_mem_erase hw))
      have n := card_erase_of_mem hx
      refine ⟨fun i => Nat.casesOn i x r,?_,?_⟩
      · rintro (_|i) h
        · exact hx
        exact mem_of_mem_erase (a i (by omega))
      rintro (_|i) (_|j) l u
      · omega
      · have hy := mem_erase.mp (a j (by omega))
        exact lt_of_le_of_ne (hm _ hy.2)
          (fun eq => hy.1 (inj _ hy.2 _ hx eq.symm))
      · omega
      exact b i j (by omega) (by omega)
    rw [not_nonempty_iff_eq_empty.mp ne,card_empty]
    exact ⟨fun _ => o,by simp,by simp⟩

variable {a b u w : I}
def rim (v : I → Space 4) (a b : I) := links v {a,b}

theorem rim_out (hi : x ∈ rim v a b) : x ≠ a ∧ x ≠ b := by
  simpa using (mem_links.mp hi).1

theorem rim_triple (ab : a ≠ b) (hi : x ∈ rim v a b) (hj : y ∈ rim v a b)
    (xy : x ≠ y) : ({a,b,x,y} : Finset I).card = 4 := by
  have h := rim_out hi
  have k := rim_out hj
  simp [ab,h.1.symm,h.2.symm,k.1.symm,k.2.symm,xy]

theorem rim_ne (g : Hull v) (ab : a ≠ b)
    (hi : x ∈ rim v a b) (hj : y ∈ rim v a b) (hk : z ∈ rim v a b)
    (xy : x ≠ y) (xz : x ≠ z) (yz : y ≠ z) :
    br v a b x y z ≠ 0 := by
  apply mt (g.br_iff _ _ _ _ _ (rim_triple ab hi hj xy)).mp
  simp [(rim_out hk).1,(rim_out hk).2,Ne.symm xz,Ne.symm yz]

-- 用第三个点定标。Plücker 关系将绕 x 的次序化为实数斜率的次序。
def delta (v : I → Space 4) (a b : I) (s : ℝ) (i j k : I) :=
  s * br v a b i j k

variable {s : ℝ}
theorem compare_slope (g : Hull v) (x y z u w a b : I) (s : ℝ)
    (h : 0 < delta v a b s x y z)
    (p : 0 < delta v a b s x y u) (q : 0 < delta v a b s x y w) :
    (delta v a b s x z u / delta v a b s x y u <
      delta v a b s x z w / delta v a b s x y w) ↔
      0 < delta v a b s x u w := by
  rw [div_lt_div_iff₀ p q,← sub_pos]
  symm
  rw [← mul_pos_iff_of_pos_left h]
  unfold delta
  have v0 := g.plucker a b x y z u w
  have e : s * br v a b x y z * (s * br v a b x u w) =
      s * br v a b x z w * (s * br v a b x y u) -
        s * br v a b x z u * (s * br v a b x y w) := by
    linear_combination s^2 * v0
  rw [e]

end
end EpsNets3D.Transversals.Eleven
