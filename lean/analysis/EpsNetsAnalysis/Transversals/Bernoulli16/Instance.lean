module

public import EpsNetsAnalysis.Transversals.Bernoulli16.Values
public import EpsNetsAnalysis.Transversals.Dyadic16.Bound

@[expose] public section

namespace EpsNets3D.Transversals.Bernoulli16
noncomputable section
open scoped Classical
open Finset

open Nav Rank
variable {I J : Type} {d m t k : ℕ} {R : I → J → Prop}
    {i : I} {S T U V : Finset I} {f g : Act I} {x y : ℝ}

open Transfer16 Dyadic16 Fusion16

local instance (priority := 2000) classicalEq (A : Type) : DecidableEq A := Classical.typeDecidableEq A

variable {h : ℕ} {G : Type} [Fintype I] [Fintype J] [Fintype G]

/-- 复制需求只增加查询点。行点本身被所有行覆盖。 -/
theorem copied (u : m ≤ Fintype.card I) (v : ∀ j, m ≤ (req R j).card) :
    thick (copy R G) ((univ : Finset I).image Sum.inl) m := by
  have a (A : Finset I) (j : Item I G J) (b : m ≤ A.card)
      (r : ∀ i ∈ A, copy R G (.inl i) j) :
      m ≤ (req (copy R G) j ∩ ((univ : Finset I).image Sum.inl)).card := by
    let e := Sum.inl (β:=G × J) (α:=I)
    have c : (A.image e).card = A.card := card_image_of_injective _ Sum.inl_injective
    refine b.trans (c.ge.trans (card_le_card ?_))
    intro z f
    obtain ⟨i,p,rfl⟩ := mem_image.mp f
    exact mem_inter.mpr ⟨mem_filter.mpr ⟨mem_univ _,r i p⟩,mem_image_of_mem _ (mem_univ i)⟩
  rintro (i | ⟨g,j⟩)
  · exact a univ (.inl i) (by rwa [card_univ]) (fun _ _ => trivial)
  exact a (req R j) (.inr (g,j)) (v j) (fun _ p => (mem_filter.mp p).2)

def quota (M k : ℕ) := ⌈(M:ℝ)/2^k⌉₊

theorem quota_le {M n : ℕ} (a : M ≤ 2^k*n) : quota M k ≤ n := by
  rw [quota,Nat.ceil_le,div_le_iff₀ (by positivity : (0:ℝ)<2^k),mul_comm]
  exact_mod_cast a

theorem copied_rows (h k : ℕ) :
    thick (copy (board h k) (Fin (Fintype.card (Rows h k))))
      ((univ : Finset (Rows h k)).image Sum.inl) (quota (Fintype.card (Rows h k)) k) := by
  exact copied (R:=board h k) (G:=Fin (Fintype.card (Rows h k)))
    (quota_le (k:=k) (Nat.le_mul_of_pos_left _ (by positivity))) (fun j => quota_le j.property)

/-- 在同一组整数欧氏站点上获得行集合和两个显式目标值。 -/
theorem row_witnesses (p : 1 ≤ k) (s : k ≤ h) (a : 20*h+2 ≤ d) :
    let M := Fintype.card (Rows h k)
    let q := quota M k
    ∃ P : Core h k → Space d,Function.Injective P ∧ Valid P ∧ short P (((height h k)^8)^9) ∧
      (∀ ℓ : ℕ,ℓ ≤ q → ∃ E, Law E ∧ SA (Eucl P) ℓ E ∧ E cost=M/((q:ℝ)-ℓ+1)) ∧
      (∀ t : ℕ,∀ x : ℝ, 2*t ≤ x → x ≤ q →
        ∃ E,Law E ∧ Relax (Eucl P) t false E ∧ E cost=M*x/q) := by
  intro M q
  let _ := exists_query (p.trans s) p
  have r : Solvable (board h k) := possible (Dyadic16.positive (p.trans s) p)
  obtain ⟨P,i,e,b,c,_⟩ := transfer r r.cap (p.trans s) (rows_le p s)
    ((sign_dimension h).le.trans a) (Dyadic16.matrix h p)
  refine ⟨P,i,e,b,?_⟩
  rw [c]
  have w := copied_rows h k
  have z : (((univ : Finset (Rows h k)).image (Sum.inl
      (β:=Fin M × Queries h k))).card) = M := by
    rw [card_image_of_injective _ Sum.inl_injective,card_univ]
  constructor
  · intro ℓ l
    obtain ⟨E,hL,g,j⟩ := thick_sa w l
    rw [z] at j
    exact ⟨E,hL,⟨hL.unit,fun S T _ => hL.pos (cyl_nn S T),g⟩,j⟩
  intro t x f g
  have v : 0 < M := Dyadic16.positive (p.trans s) p
  have o : 0 < q := Nat.ceil_pos.mpr (by positivity : (0:ℝ)<M/2^k)
  obtain ⟨E,hL,l,j⟩ := thick_sos w o f g
  rw [z] at j
  exact ⟨E,hL,l,j⟩


end
end EpsNets3D.Transversals.Bernoulli16
